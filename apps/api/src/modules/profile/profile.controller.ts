import type { Response } from "express"
import type { UploadedFile } from "express-fileupload"
import type { AuthenticatedRequest } from "../../middleware/auth.js"
import { ServiceError } from "../auth/auth.service.js"
import {
  deleteAccountService,
  getAllUserDetailsService,
  getEnrolledCoursesService,
  instructorDashboardService,
  updateDisplayPictureService,
  updateProfileService,
} from "./profile.service.js"

function handleError(res: Response, error: unknown, fallback: string) {
  if (error instanceof ServiceError) {
    res.status(error.statusCode).json({ success: false, message: error.message })
    return
  }
  console.error(fallback, error)
  res.status(500).json({ success: false, message: fallback })
}

export async function updateProfile(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    if (!userId) {
      res.status(401).json({ success: false, message: "Unauthorized" })
      return
    }
    const updatedUserDetails = await updateProfileService(userId, req.body)
    res.json({
      success: true,
      message: "Profile updated successfully",
      updatedUserDetails,
    })
  } catch (error) {
    handleError(res, error, "Could not update profile")
  }
}

export async function deleteAccount(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    if (!userId) {
      res.status(401).json({ success: false, message: "Unauthorized" })
      return
    }
    await deleteAccountService(userId)
    res.status(200).json({ success: true, message: "User deleted successfully" })
  } catch (error) {
    handleError(res, error, "User Cannot be deleted successfully")
  }
}

export async function getAllUserDetails(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    if (!userId) {
      res.status(401).json({ success: false, message: "Unauthorized" })
      return
    }
    const data = await getAllUserDetailsService(userId)
    res.status(200).json({
      success: true,
      message: "User Data fetched successfully",
      data,
    })
  } catch (error) {
    handleError(res, error, "Failed to fetch user details")
  }
}

export async function updateDisplayPicture(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    const file = req.files?.displayPicture as UploadedFile | undefined
    if (!userId || !file) {
      res.status(400).json({ success: false, message: "Display picture is required" })
      return
    }
    const data = await updateDisplayPictureService(userId, file)
    res.json({
      success: true,
      message: "Image Updated successfully",
      data,
    })
  } catch (error) {
    handleError(res, error, "Could not update display picture")
  }
}

export async function getEnrolledCourses(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    if (!userId) {
      res.status(401).json({ success: false, message: "Unauthorized" })
      return
    }
    const data = await getEnrolledCoursesService(userId)
    res.status(200).json({ success: true, data })
  } catch (error) {
    handleError(res, error, "Failed to fetch enrolled courses")
  }
}

export async function instructorDashboard(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    if (!userId) {
      res.status(401).json({ success: false, message: "Unauthorized" })
      return
    }
    const courses = await instructorDashboardService(userId)
    res.status(200).json({ success: true, courses })
  } catch (error) {
    handleError(res, error, "Server Error")
  }
}
