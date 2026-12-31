"use client"

import { use, useState, type ChangeEvent, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Eye, EyeOff } from "lucide-react"
import { OpenRoute } from "@/components/core/Auth/OpenRoute"
import { resetPassword } from "@/services/operations/authAPI"
import { useAppDispatch, useAppSelector } from "@/store"

export default function UpdatePasswordPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id: token } = use(params)
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { loading } = useAppSelector((state) => state.auth)

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleOnSubmit = (e: FormEvent) => {
    e.preventDefault()
    dispatch(
      resetPassword(formData.password, formData.confirmPassword, token, router.push)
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
              Choose new password
            </h1>
            <p className="my-4 text-[1.125rem] leading-[1.625rem] text-richblack-100">
              Almost done. Enter your new password and you&apos;re all set.
            </p>
            <form onSubmit={handleOnSubmit}>
              <label className="relative block">
                <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                  New Password <sup className="text-pink-200">*</sup>
                </p>
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleOnChange}
                  placeholder="Enter Password"
                  className="form-style w-full !pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-[38px] z-[10] cursor-pointer text-richblack-200"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </label>

              <label className="relative mt-3 block">
                <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                  Confirm New Password <sup className="text-pink-200">*</sup>
                </p>
                <input
                  required
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleOnChange}
                  placeholder="Confirm Password"
                  className="form-style w-full !pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 top-[38px] z-[10] cursor-pointer text-richblack-200"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </label>

              <button
                type="submit"
                className="mt-6 w-full rounded-[8px] bg-yellow-50 px-[12px] py-[12px] font-semibold text-richblack-900 transition hover:bg-yellow-100"
              >
                Reset Password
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
