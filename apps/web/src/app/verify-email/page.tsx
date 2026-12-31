"use client"

import { useEffect, useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, RotateCcw } from "lucide-react"
import { OpenRoute } from "@/components/core/Auth/OpenRoute"
import { sendOtp, signUp } from "@/services/operations/authAPI"
import { useAppDispatch, useAppSelector } from "@/store"

export default function VerifyEmailPage() {
  const [otp, setOtp] = useState("")
  const { signupData, loading } = useAppSelector((state) => state.auth)
  const dispatch = useAppDispatch()
  const router = useRouter()

  useEffect(() => {
    if (!signupData) {
      router.replace("/signup")
    }
  }, [signupData, router])

  const handleVerifyAndSignup = (e: FormEvent) => {
    e.preventDefault()
    if (!signupData) return
    const { accountType, firstName, lastName, email, password, confirmPassword } =
      signupData
    dispatch(
      signUp(
        accountType,
        firstName,
        lastName,
        email,
        password,
        confirmPassword,
        otp,
        router.push
      )
    )
  }

  return (
    <OpenRoute>
      <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
        {loading ? (
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-richblack-700 border-t-yellow-50" />
        ) : (
          <div className="max-w-[500px] p-4 lg:p-8">
            <h1 className="text-[1.875rem] font-semibold leading-[2.375rem] text-richblack-5">
              Verify Email
            </h1>
            <p className="my-4 text-[1.125rem] leading-[1.625rem] text-richblack-100">
              A verification code has been sent to you. Enter the 6-digit code
              below.
            </p>
            <form onSubmit={handleVerifyAndSignup}>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter 6-digit OTP"
                className="form-style w-full text-center text-2xl tracking-[0.6em]"
              />
              <button
                type="submit"
                className="mt-6 w-full rounded-[8px] bg-yellow-50 p-[12px] font-semibold text-richblack-900 transition hover:bg-yellow-100"
              >
                Verify Email
              </button>
            </form>
            <div className="mt-6 flex items-center justify-between">
              <Link href="/signup">
                <p className="flex items-center gap-x-2 text-richblack-5">
                  <ArrowLeft className="h-4 w-4" /> Back To Signup
                </p>
              </Link>
              {signupData && (
                <button
                  type="button"
                  onClick={() => dispatch(sendOtp(signupData.email, router.push))}
                  className="flex items-center gap-x-2 text-richblue-100 hover:underline"
                >
                  <RotateCcw className="h-4 w-4" />
                  Resend it
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </OpenRoute>
  )
}
