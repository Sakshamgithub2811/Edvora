import { toast } from "react-hot-toast"
import type { AccountType } from "@edvora/shared"
import type { AppDispatch } from "@/store"
import { setLoading, setToken } from "@/store/slices/authSlice"
import { resetCart } from "@/store/slices/cartSlice"
import { setUser, type UserProfile } from "@/store/slices/profileSlice"
import { safeRemoveItem, safeSetItem } from "@/store/storage"
import { apiConnector } from "../apiConnector"
import { endpoints } from "../apis"

type NavigateFn = (path: string) => void

interface AuthResponse {
  success: boolean
  message: string
  token?: string
  user?: UserProfile
}

export function sendOtp(email: string, navigate: NavigateFn) {
  return async (dispatch: AppDispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))
    try {
      const response = await apiConnector<AuthResponse>("POST", endpoints.SENDOTP_API, {
        email,
        checkUserPresent: true,
      })

      if (!response.data.success) {
        throw new Error(response.data.message)
      }

      toast.success("OTP Sent Successfully")
      navigate("/verify-email")
    } catch {
      toast.error("Could Not Send OTP")
    } finally {
      dispatch(setLoading(false))
      toast.dismiss(toastId)
    }
  }
}

export function signUp(
  accountType: AccountType,
  firstName: string,
  lastName: string,
  email: string,
  password: string,
  confirmPassword: string,
  otp: string,
  navigate: NavigateFn
) {
  return async (dispatch: AppDispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))
    try {
      const response = await apiConnector<AuthResponse>("POST", endpoints.SIGNUP_API, {
        accountType,
        firstName,
        lastName,
        email,
        password,
        confirmPassword,
        otp,
      })

      if (!response.data.success) {
        throw new Error(response.data.message)
      }
      toast.success("Signup Successful")
      navigate("/login")
    } catch {
      toast.error("Signup Failed")
      navigate("/signup")
    } finally {
      dispatch(setLoading(false))
      toast.dismiss(toastId)
    }
  }
}

export function login(email: string, password: string, navigate: NavigateFn) {
  return async (dispatch: AppDispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))
    try {
      const response = await apiConnector<AuthResponse>("POST", endpoints.LOGIN_API, {
        email,
        password,
      })

      if (!response.data.success || !response.data.token || !response.data.user) {
        throw new Error(response.data.message)
      }

      toast.success("Login Successful")
      dispatch(setToken(response.data.token))
      const userImage = response.data.user.image
        ? response.data.user.image
        : `https://api.dicebear.com/5.x/initials/svg?seed=${response.data.user.firstName} ${response.data.user.lastName}`
      dispatch(setUser({ ...response.data.user, image: userImage }))
      safeSetItem("token", response.data.token)
      navigate("/dashboard/my-profile")
    } catch {
      toast.error("Login Failed")
    } finally {
      dispatch(setLoading(false))
      toast.dismiss(toastId)
    }
  }
}

export function getPasswordResetToken(
  email: string,
  setEmailSent: (sent: boolean) => void
) {
  return async (dispatch: AppDispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))
    try {
      const response = await apiConnector<AuthResponse>(
        "POST",
        endpoints.RESETPASSTOKEN_API,
        { email }
      )

      if (!response.data.success) {
        throw new Error(response.data.message)
      }

      toast.success("Reset Email Sent")
      setEmailSent(true)
    } catch {
      toast.error("Failed To Send Reset Email")
    } finally {
      toast.dismiss(toastId)
      dispatch(setLoading(false))
    }
  }
}

export function resetPassword(
  password: string,
  confirmPassword: string,
  token: string,
  navigate: NavigateFn
) {
  return async (dispatch: AppDispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))
    try {
      const response = await apiConnector<AuthResponse>(
        "POST",
        endpoints.RESETPASSWORD_API,
        { password, confirmPassword, token }
      )

      if (!response.data.success) {
        throw new Error(response.data.message)
      }

      toast.success("Password Reset Successfully")
      navigate("/login")
    } catch {
      toast.error("Failed To Reset Password")
    } finally {
      toast.dismiss(toastId)
      dispatch(setLoading(false))
    }
  }
}

export function logout(navigate: NavigateFn) {
  return (dispatch: AppDispatch) => {
    dispatch(setToken(null))
    dispatch(setUser(null))
    dispatch(resetCart())
    safeRemoveItem("token")
    safeRemoveItem("user")
    toast.success("Logged Out")
    navigate("/")
  }
}
