import type { Request, Response } from "express"
import { loginSchema, sendOtpSchema, signupSchema } from "@edvora/shared"
import type { AuthenticatedRequest } from "../../middleware/auth.js"
import {
  changePasswordService,
  loginService,
  resetPasswordService,
  resetPasswordTokenService,
  sendOtpService,
  ServiceError,
  signupService,
} from "./auth.service.js"

function handleError(res: Response, error: unknown, fallbackMessage: string) {
  if (error instanceof ServiceError) {
    res.status(error.statusCode).json({ success: false, message: error.message })
    return
  }
  console.error(fallbackMessage, error)
  res.status(500).json({ success: false, message: fallbackMessage })
}

export async function sendotp(req: Request, res: Response): Promise<void> {
  const parsed = sendOtpSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ success: false, message: parsed.error.issues[0]?.message ?? "Invalid email" })
    return
  }
  try {
    const otp = await sendOtpService(parsed.data.email)
    res.status(200).json({
      success: true,
      message: "OTP Sent Successfully",
      ...(process.env.NODE_ENV !== "production" ? { otp } : {}),
    })
  } catch (error) {
    handleError(res, error, "Could not send OTP")
  }
}

export async function signup(req: Request, res: Response): Promise<void> {
  const parsed = signupSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(403).json({
      success: false,
      message: parsed.error.issues[0]?.message ?? "All Fields are required",
    })
    return
  }
  try {
    const user = await signupService(parsed.data)
    res.status(200).json({
      success: true,
      user,
      message: "User registered successfully",
    })
  } catch (error) {
    handleError(res, error, "User cannot be registered. Please try again.")
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message ?? "Please Fill up All the Required Fields",
    })
    return
  }
  try {
    const { token, user } = await loginService(
      parsed.data.email,
      parsed.data.password
    )
    res
      .cookie("token", token, {
        expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        httpOnly: true,
      })
      .status(200)
      .json({
        success: true,
        token,
        user,
        message: "User Login Success",
      })
  } catch (error) {
    handleError(res, error, "Login Failure Please Try Again")
  }
}

export async function changePassword(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    const { oldPassword, newPassword } = req.body as {
      oldPassword?: string
      newPassword?: string
    }
    if (!userId || !oldPassword || !newPassword) {
      res.status(400).json({ success: false, message: "All fields are required" })
      return
    }
    await changePasswordService(userId, oldPassword, newPassword)
    res.status(200).json({ success: true, message: "Password updated successfully" })
  } catch (error) {
    handleError(res, error, "Error occurred while updating password")
  }
}

export async function resetPasswordToken(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { email } = req.body as { email?: string }
    if (!email) {
      res.status(400).json({ success: false, message: "Email is required" })
      return
    }
    await resetPasswordTokenService(email)
    res.json({
      success: true,
      message: "Email Sent Successfully, Please Check Your Email to Continue Further",
    })
  } catch (error) {
    handleError(res, error, "Some Error in Sending the Reset Message")
  }
}

export async function resetPassword(req: Request, res: Response): Promise<void> {
  try {
    const { password, confirmPassword, token } = req.body as {
      password?: string
      confirmPassword?: string
      token?: string
    }
    if (!password || !confirmPassword || !token) {
      res.status(400).json({ success: false, message: "All fields are required" })
      return
    }
    await resetPasswordService(password, confirmPassword, token)
    res.json({ success: true, message: "Password Reset Successful" })
  } catch (error) {
    handleError(res, error, "Some Error in Updating the Password")
  }
}
