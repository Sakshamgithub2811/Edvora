import { toast } from "react-hot-toast"
import type { AppDispatch } from "@/store"
import { setLoading, setUser, type UserProfile } from "@/store/slices/profileSlice"
import { apiConnector } from "../apiConnector"
import { profileEndpoints } from "../apis"
import { logout } from "./authAPI"

type NavigateFn = (path: string) => void

interface UserDetailsResponse {
  success: boolean
  message: string
  data: UserProfile
}

interface EnrolledCoursesResponse {
  success: boolean
  message: string
  data: unknown[]
}

interface InstructorDataResponse {
  success: boolean
  courses: unknown[]
}

export function getUserDetails(token: string, navigate: NavigateFn) {
  return async (dispatch: AppDispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))
    try {
      const response = await apiConnector<UserDetailsResponse>(
        "GET",
        profileEndpoints.GET_USER_DETAILS_API,
        undefined,
        { Authorization: `Bearer ${token}` }
      )

      if (!response.data.success) {
        throw new Error(response.data.message)
      }
      const userImage = response.data.data.image
        ? response.data.data.image
        : `https://api.dicebear.com/5.x/initials/svg?seed=${response.data.data.firstName} ${response.data.data.lastName}`
      dispatch(setUser({ ...response.data.data, image: userImage }))
    } catch {
      dispatch(logout(navigate))
      toast.error("Could Not Get User Details")
    } finally {
      toast.dismiss(toastId)
      dispatch(setLoading(false))
    }
  }
}

export async function getUserEnrolledCourses(token: string): Promise<unknown[]> {
  const toastId = toast.loading("Loading...")
  let result: unknown[] = []
  try {
    const response = await apiConnector<EnrolledCoursesResponse>(
      "GET",
      profileEndpoints.GET_USER_ENROLLED_COURSES_API,
      undefined,
      { Authorization: `Bearer ${token}` }
    )

    if (!response.data.success) {
      throw new Error(response.data.message)
    }
    result = response.data.data
  } catch {
    toast.error("Could Not Get Enrolled Courses")
  } finally {
    toast.dismiss(toastId)
  }
  return result
}

export async function getInstructorData(token: string): Promise<unknown[]> {
  const toastId = toast.loading("Loading...")
  let result: unknown[] = []
  try {
    const response = await apiConnector<InstructorDataResponse>(
      "GET",
      profileEndpoints.GET_INSTRUCTOR_DATA_API,
      undefined,
      { Authorization: `Bearer ${token}` }
    )
    result = response?.data?.courses ?? []
  } catch {
    toast.error("Could Not Get Instructor Data")
  } finally {
    toast.dismiss(toastId)
  }
  return result
}
