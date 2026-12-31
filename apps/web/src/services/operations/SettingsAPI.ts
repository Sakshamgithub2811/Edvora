import { toast } from "react-hot-toast"
import type { AppDispatch } from "@/store"
import { setUser, type UserProfile } from "@/store/slices/profileSlice"
import { apiConnector } from "../apiConnector"
import { settingsEndpoints } from "../apis"
import { logout } from "./authAPI"

type NavigateFn = (path: string) => void

export function updateDisplayPicture(token: string, formData: FormData) {
  return async (dispatch: AppDispatch) => {
    const toastId = toast.loading("Loading...")
    try {
      const response = await apiConnector<{
        success: boolean
        message: string
        data: UserProfile
      }>("PUT", settingsEndpoints.UPDATE_DISPLAY_PICTURE_API, formData, {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      })

      if (!response.data.success) {
        throw new Error(response.data.message)
      }
      toast.success("Display Picture Updated Successfully")
      dispatch(setUser(response.data.data))
    } catch {
      toast.error("Could Not Update Display Picture")
    } finally {
      toast.dismiss(toastId)
    }
  }
}

export function updateProfile(token: string, formData: Record<string, unknown>) {
  return async (dispatch: AppDispatch) => {
    const toastId = toast.loading("Loading...")
    try {
      const response = await apiConnector<{
        success: boolean
        message: string
        updatedUserDetails: UserProfile
      }>("PUT", settingsEndpoints.UPDATE_PROFILE_API, formData, {
        Authorization: `Bearer ${token}`,
      })

      if (!response.data.success) {
        throw new Error(response.data.message)
      }
      const details = response.data.updatedUserDetails
      const userImage = details.image
        ? details.image
        : `https://api.dicebear.com/5.x/initials/svg?seed=${details.firstName} ${details.lastName}`
      dispatch(setUser({ ...details, image: userImage }))
      toast.success("Profile Updated Successfully")
    } catch {
      toast.error("Could Not Update Profile")
    } finally {
      toast.dismiss(toastId)
    }
  }
}

export async function changePassword(
  token: string,
  formData: Record<string, unknown>
): Promise<void> {
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector<{ success: boolean; message: string }>(
      "POST",
      settingsEndpoints.CHANGE_PASSWORD_API,
      formData,
      { Authorization: `Bearer ${token}` }
    )

    if (!response.data.success) {
      throw new Error(response.data.message)
    }
    toast.success("Password Changed Successfully")
  } catch {
    toast.error("Could Not Change Password")
  } finally {
    toast.dismiss(toastId)
  }
}

export function deleteProfile(token: string, navigate: NavigateFn) {
  return async (dispatch: AppDispatch) => {
    const toastId = toast.loading("Loading...")
    try {
      const response = await apiConnector<{ success: boolean; message: string }>(
        "DELETE",
        settingsEndpoints.DELETE_PROFILE_API,
        undefined,
        { Authorization: `Bearer ${token}` }
      )

      if (!response.data.success) {
        throw new Error(response.data.message)
      }
      toast.success("Profile Deleted Successfully")
      dispatch(logout(navigate))
    } catch {
      toast.error("Could Not Delete Profile")
    } finally {
      toast.dismiss(toastId)
    }
  }
}
