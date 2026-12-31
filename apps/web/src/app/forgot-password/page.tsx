"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { OpenRoute } from "@/components/core/Auth/OpenRoute"
import { getPasswordResetToken } from "@/services/operations/authAPI"
import { useAppDispatch, useAppSelector } from "@/store"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [emailSent, setEmailSent] = useState(false)
  const dispatch = useAppDispatch()
  const { loading } = useAppSelector((state) => state.auth)

  const handleOnSubmit = (e: FormEvent) => {
    e.preventDefault()
    dispatch(getPasswordResetToken(email, setEmailSent))
  }

  return (
    <OpenRoute>
      <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
        {loading ? (
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-richblack-700 border-t-yellow-50" />
        ) : (
          <div className="max-w-[500px] p-4 lg:p-8">
            <h1 className="text-[1.875rem] font-semibold leading-[2.375rem] text-richblack-5">
              {!emailSent ? "Reset your password" : "Check email"}
            </h1>
            <p className="my-4 text-[1.125rem] leading-[1.625rem] text-richblack-100">
              {!emailSent
                ? "Have no fear. We'll email you instructions to reset your password."
                : `We have sent the reset email to ${email}`}
            </p>
            <form onSubmit={handleOnSubmit}>
              {!emailSent && (
                <label className="w-full">
                  <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                    Email Address <sup className="text-pink-200">*</sup>
                  </p>
                  <input
                    required
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="form-style w-full"
                  />
                </label>
              )}
              <button
                type="submit"
                className="mt-6 w-full rounded-[8px] bg-yellow-50 px-[12px] py-[12px] font-semibold text-richblack-900 transition hover:bg-yellow-100"
              >
                {!emailSent ? "Submit" : "Resend Email"}
              </button>
            </form>
            <div className="mt-6 flex items-center justify-between">
              <Link href="/login">
                <p className="flex items-center gap-x-2 text-richblack-5">
                  <ArrowLeft className="h-4 w-4" /> Back To Login
                </p>
              </Link>
            </div>
          </div>
        )}
      </div>
    </OpenRoute>
  )
}
