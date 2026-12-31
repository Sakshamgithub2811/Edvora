import { toast } from "react-hot-toast"
import { apiConnector } from "../apiConnector"
import { courseEndpoints } from "../apis"

interface ApiPayload<T = unknown> {
  success: boolean
  message?: string
  data?: T
  updatedCourse?: T
  error?: string
}

function getErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback
}

export async function getAllCourses(): Promise<unknown[]> {
  const toastId = toast.loading("Loading...")
  let result: unknown[] = []
  try {
    const response = await apiConnector<ApiPayload<unknown[]>>(
      "GET",
      courseEndpoints.GET_ALL_COURSE_API
    )
    if (!response?.data?.success) {
      throw new Error("Could Not Fetch Courses")
    }
    result = response.data.data ?? []
  } catch (error) {
    toast.error(getErrorMessage(error, "Could Not Fetch Courses"))
  } finally {
    toast.dismiss(toastId)
  }
  return result
}

export async function fetchCourseDetails(courseId: string): Promise<unknown> {
  const toastId = toast.loading("Loading...")
  let result: unknown = null
  try {
    const response = await apiConnector<ApiPayload>(
      "POST",
      courseEndpoints.COURSE_DETAILS_API,
      { courseId }
    )
    if (!response.data.success) {
      throw new Error(response.data.message ?? "Could Not Fetch Course Details")
    }
    result = response.data
  } catch (error: unknown) {
    const maybeAxios = error as { response?: { data?: unknown } }
    result = maybeAxios.response?.data ?? null
  } finally {
    toast.dismiss(toastId)
  }
  return result
}

export async function fetchCourseCategories(): Promise<unknown[]> {
  let result: unknown[] = []
  try {
    const response = await apiConnector<ApiPayload<unknown[]>>(
      "GET",
      courseEndpoints.COURSE_CATEGORIES_API
    )
    if (!response?.data?.success) {
      throw new Error("Could Not Fetch Course Categories")
    }
    result = response.data.data ?? []
  } catch (error) {
    toast.error(getErrorMessage(error, "Could Not Fetch Course Categories"))
  }
  return result
}

export async function addCourseDetails(
  data: FormData,
  token: string
): Promise<unknown> {
  let result: unknown = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector<ApiPayload>(
      "POST",
      courseEndpoints.CREATE_COURSE_API,
      data,
      {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      }
    )
    if (!response?.data?.success) {
      throw new Error("Could Not Add Course Details")
    }
    toast.success("Course Details Added Successfully")
    result = response.data.data
  } catch (error) {
    toast.error(getErrorMessage(error, "Could Not Add Course Details"))
  } finally {
    toast.dismiss(toastId)
  }
  return result
}

export async function editCourseDetails(
  data: FormData,
  token: string
): Promise<unknown> {
  let result: unknown = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector<ApiPayload>(
      "POST",
      courseEndpoints.EDIT_COURSE_API,
      data,
      {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      }
    )
    if (!response?.data?.success) {
      throw new Error("Could Not Update Course Details")
    }
    toast.success("Course Details Updated Successfully")
    result = response.data.data
  } catch (error) {
    toast.error(getErrorMessage(error, "Could Not Update Course Details"))
  } finally {
    toast.dismiss(toastId)
  }
  return result
}

export async function createSection(
  data: Record<string, unknown>,
  token: string
): Promise<unknown> {
  let result: unknown = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector<ApiPayload>(
      "POST",
      courseEndpoints.CREATE_SECTION_API,
      data,
      { Authorization: `Bearer ${token}` }
    )
    if (!response?.data?.success) {
      throw new Error("Could Not Create Section")
    }
    toast.success("Course Section Created")
    result = response.data.updatedCourse
  } catch (error) {
    toast.error(getErrorMessage(error, "Could Not Create Section"))
  } finally {
    toast.dismiss(toastId)
  }
  return result
}

export async function createSubSection(
  data: FormData,
  token: string
): Promise<unknown> {
  let result: unknown = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector<ApiPayload>(
      "POST",
      courseEndpoints.CREATE_SUBSECTION_API,
      data,
      { Authorization: `Bearer ${token}` }
    )
    if (!response?.data?.success) {
      throw new Error("Could Not Add Lecture")
    }
    toast.success("Lecture Added")
    result = response.data.data
  } catch (error) {
    toast.error(getErrorMessage(error, "Could Not Add Lecture"))
  } finally {
    toast.dismiss(toastId)
  }
  return result
}

export async function updateSection(
  data: Record<string, unknown>,
  token: string
): Promise<unknown> {
  let result: unknown = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector<ApiPayload>(
      "POST",
      courseEndpoints.UPDATE_SECTION_API,
      data,
      { Authorization: `Bearer ${token}` }
    )
    if (!response?.data?.success) {
      throw new Error("Could Not Update Section")
    }
    toast.success("Course Section Updated")
    result = response.data.data
  } catch (error) {
    toast.error(getErrorMessage(error, "Could Not Update Section"))
  } finally {
    toast.dismiss(toastId)
  }
  return result
}

export async function updateSubSection(
  data: FormData,
  token: string
): Promise<unknown> {
  let result: unknown = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector<ApiPayload>(
      "POST",
      courseEndpoints.UPDATE_SUBSECTION_API,
      data,
      { Authorization: `Bearer ${token}` }
    )
    if (!response?.data?.success) {
      throw new Error("Could Not Update Lecture")
    }
    toast.success("Lecture Updated")
    result = response.data.data
  } catch (error) {
    toast.error(getErrorMessage(error, "Could Not Update Lecture"))
  } finally {
    toast.dismiss(toastId)
  }
  return result
}

export async function deleteSection(
  data: Record<string, unknown>,
  token: string
): Promise<unknown> {
  let result: unknown = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector<ApiPayload>(
      "POST",
      courseEndpoints.DELETE_SECTION_API,
      data,
      { Authorization: `Bearer ${token}` }
    )
    if (!response?.data?.success) {
      throw new Error("Could Not Delete Section")
    }
    toast.success("Course Section Deleted")
    result = response.data.data
  } catch (error) {
    toast.error(getErrorMessage(error, "Could Not Delete Section"))
  } finally {
    toast.dismiss(toastId)
  }
  return result
}

export async function deleteSubSection(
  data: Record<string, unknown>,
  token: string
): Promise<unknown> {
  let result: unknown = null
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector<ApiPayload>(
      "POST",
      courseEndpoints.DELETE_SUBSECTION_API,
      data,
      { Authorization: `Bearer ${token}` }
    )
    if (!response?.data?.success) {
      throw new Error("Could Not Delete Lecture")
    }
    toast.success("Lecture Deleted")
    result = response.data.data
  } catch (error) {
    toast.error(getErrorMessage(error, "Could Not Delete Lecture"))
  } finally {
    toast.dismiss(toastId)
  }
  return result
}

export async function fetchInstructorCourses(token: string): Promise<unknown[]> {
  let result: unknown[] = []
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector<ApiPayload<unknown[]>>(
      "GET",
      courseEndpoints.GET_ALL_INSTRUCTOR_COURSES_API,
      undefined,
      { Authorization: `Bearer ${token}` }
    )
    if (!response?.data?.success) {
      throw new Error("Could Not Fetch Instructor Courses")
    }
    result = response.data.data ?? []
  } catch (error) {
    toast.error(getErrorMessage(error, "Could Not Fetch Instructor Courses"))
  } finally {
    toast.dismiss(toastId)
  }
  return result
}

export async function deleteCourse(
  data: Record<string, unknown>,
  token: string
): Promise<void> {
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector<ApiPayload>(
      "DELETE",
      courseEndpoints.DELETE_COURSE_API,
      data,
      { Authorization: `Bearer ${token}` }
    )
    if (!response?.data?.success) {
      throw new Error("Could Not Delete Course")
    }
    toast.success("Course Deleted")
  } catch (error) {
    toast.error(getErrorMessage(error, "Could Not Delete Course"))
  } finally {
    toast.dismiss(toastId)
  }
}

export async function getFullDetailsOfCourse(
  courseId: string,
  token: string
): Promise<unknown> {
  const toastId = toast.loading("Loading...")
  let result: unknown = null
  try {
    const response = await apiConnector<ApiPayload>(
      "POST",
      courseEndpoints.GET_FULL_COURSE_DETAILS_AUTHENTICATED,
      { courseId },
      { Authorization: `Bearer ${token}` }
    )
    if (!response.data.success) {
      throw new Error(response.data.message ?? "Could Not Fetch Course Details")
    }
    result = response.data.data
  } catch (error: unknown) {
    const maybeAxios = error as { response?: { data?: unknown } }
    result = maybeAxios.response?.data ?? null
  } finally {
    toast.dismiss(toastId)
  }
  return result
}

export async function markLectureAsComplete(
  data: Record<string, unknown>,
  token: string
): Promise<boolean> {
  let result = false
  const toastId = toast.loading("Loading...")
  try {
    const response = await apiConnector<ApiPayload>(
      "POST",
      courseEndpoints.LECTURE_COMPLETION_API,
      data,
      { Authorization: `Bearer ${token}` }
    )
    if (!response.data.message) {
      throw new Error(response.data.error ?? "Could not mark lecture complete")
    }
    toast.success("Lecture Completed")
    result = true
  } catch (error) {
    toast.error(getErrorMessage(error, "Could not mark lecture complete"))
  } finally {
    toast.dismiss(toastId)
  }
  return result
}

export async function createRating(
  data: Record<string, unknown>,
  token: string
): Promise<boolean> {
  const toastId = toast.loading("Loading...")
  let success = false
  try {
    const response = await apiConnector<ApiPayload>(
      "POST",
      courseEndpoints.CREATE_RATING_API,
      data,
      { Authorization: `Bearer ${token}` }
    )
    if (!response?.data?.success) {
      throw new Error("Could Not Create Rating")
    }
    toast.success("Rating Created")
    success = true
  } catch (error) {
    toast.error(getErrorMessage(error, "Could Not Create Rating"))
  } finally {
    toast.dismiss(toastId)
  }
  return success
}
