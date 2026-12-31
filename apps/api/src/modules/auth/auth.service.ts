import crypto from "node:crypto"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import otpGenerator from "otp-generator"
import type { AccountType } from "@edvora/shared"
import { prisma } from "../../config/prisma.js"
import {
  otpVerificationEmail,
  passwordUpdatedEmail,
} from "../../mail/templates/index.js"
import { mailSender } from "../../utils/mailSender.js"
import { withMongoId } from "../../utils/serialize.js"

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-secret"

export class ServiceError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message)
  }
}

export async function sendOtpService(email: string): Promise<string> {
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    throw new ServiceError(401, "User is Already Registered")
  }

  let otp = otpGenerator.generate(6, {
    upperCaseAlphabets: false,
    lowerCaseAlphabets: false,
    specialChars: false,
  })

  while (await prisma.oTP.findFirst({ where: { otp, expiresAt: { gt: new Date() } } })) {
    otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
    })
  }

  const expiresAt = new Date(Date.now() + 5 * 60 * 1000)
  await prisma.oTP.create({
    data: { email, otp, expiresAt },
  })

  await mailSender(email, "Verification Email", otpVerificationEmail(otp))
  return otp
}

export async function signupService(input: {
  firstName: string
  lastName: string
  email: string
  password: string
  accountType: AccountType
  otp: string
}) {
  const existingUser = await prisma.user.findUnique({
    where: { email: input.email },
  })
  if (existingUser) {
    throw new ServiceError(400, "User already exists. Please sign in to continue.")
  }

  const latestOtp = await prisma.oTP.findFirst({
    where: { email: input.email },
    orderBy: { createdAt: "desc" },
  })

  if (!latestOtp || latestOtp.expiresAt < new Date()) {
    throw new ServiceError(400, "The OTP is not valid or has expired")
  }
  if (latestOtp.otp !== input.otp) {
    throw new ServiceError(400, "The OTP is not valid")
  }

  const hashedPassword = await bcrypt.hash(input.password, 10)
  const approved = input.accountType !== "Instructor"

  const user = await prisma.user.create({
    data: {
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      password: hashedPassword,
      accountType: input.accountType,
      approved,
      image: `https://api.dicebear.com/5.x/initials/svg?seed=${input.firstName} ${input.lastName}`,
      additionalDetails: {
        create: {},
      },
    },
    include: { additionalDetails: true },
  })

  const { password: _pwd, ...safeUser } = user
  return withMongoId(safeUser)
}

export async function loginService(email: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { email },
    include: { additionalDetails: true },
  })

  if (!user) {
    throw new ServiceError(401, "User is not Registered with Us Please SignUp to Continue")
  }

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    throw new ServiceError(401, "Password is incorrect")
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, accountType: user.accountType },
    JWT_SECRET,
    { expiresIn: "24h" }
  )

  const { password: _pwd, ...safeUser } = user
  return { token, user: withMongoId(safeUser) }
}

export async function changePasswordService(
  userId: string,
  oldPassword: string,
  newPassword: string
) {
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) {
    throw new ServiceError(404, "User not found")
  }

  const isMatch = await bcrypt.compare(oldPassword, user.password)
  if (!isMatch) {
    throw new ServiceError(401, "The password is incorrect")
  }

  const encryptedPassword = await bcrypt.hash(newPassword, 10)
  const updated = await prisma.user.update({
    where: { id: userId },
    data: { password: encryptedPassword },
  })

  await mailSender(
    updated.email,
    "Password for your account has been updated",
    passwordUpdatedEmail(
      updated.email,
      `${updated.firstName} ${updated.lastName}`
    )
  )
}

export async function resetPasswordTokenService(email: string) {
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    throw new ServiceError(404, `This Email: ${email} is not Registered With Us`)
  }

  const token = crypto.randomBytes(20).toString("hex")
  await prisma.user.update({
    where: { email },
    data: {
      token,
      resetPasswordExpires: new Date(Date.now() + 3600000),
    },
  })

  const url = `${process.env.FRONTEND_URL ?? "http://localhost:3000"}/update-password/${token}`
  await mailSender(
    email,
    "Password Reset",
    `Your Link for email verification is ${url}. Please click this url to reset your password.`
  )
}

export async function resetPasswordService(
  password: string,
  confirmPassword: string,
  token: string
) {
  if (password !== confirmPassword) {
    throw new ServiceError(400, "Password and Confirm Password Does not Match")
  }

  const user = await prisma.user.findFirst({ where: { token } })
  if (!user) {
    throw new ServiceError(400, "Token is Invalid")
  }
  if (!user.resetPasswordExpires || user.resetPasswordExpires < new Date()) {
    throw new ServiceError(403, "Token is Expired, Please Regenerate Your Token")
  }

  const encryptedPassword = await bcrypt.hash(password, 10)
  await prisma.user.update({
    where: { id: user.id },
    data: { password: encryptedPassword, token: null, resetPasswordExpires: null },
  })
}
