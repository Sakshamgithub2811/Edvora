import { z } from "zod"
import { ACCOUNT_TYPE } from "./constants.js"

export const sendOtpSchema = z.object({
  email: z.string().email("Invalid email address"),
})

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
})

export const signupSchema = z
  .object({
    firstName: z.string().trim().min(1, "First name is required"),
    lastName: z.string().trim().min(1, "Last name is required"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6),
    accountType: z.enum([
      ACCOUNT_TYPE.STUDENT,
      ACCOUNT_TYPE.INSTRUCTOR,
      ACCOUNT_TYPE.ADMIN,
    ]),
    otp: z.string().min(4, "OTP is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })