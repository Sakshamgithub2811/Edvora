import type { Request, Response } from "express"
import type { UploadedFile } from "express-fileupload"
import type { AuthenticatedRequest } from "../../middleware/auth.js"
import { ServiceError } from "../auth/auth.service.js"
import {
  categoryPageDetailsService,
  createCategoryService,
  createCourseService,
  createRatingService,
  createSectionService,
  createSubSectionService,
  deleteCourseService,
  deleteSectionService,
  deleteSubSectionService,
  editCourseService,
  getAllCoursesService,
  getAllRatingsService,
  getAverageRatingService,
  getCourseDetailsService,
  getFullCourseDetailsService,
  getInstructorCoursesService,
  showAllCategoriesService,
  updateCourseProgressService,
  updateSectionService,
  updateSubSectionService,
} from "./course.service.js"

function handleError(res: Response, error: unknown, fallback: string) {
  if (error instanceof ServiceError) {
    res.status(error.statusCode).json({ success: false, message: error.message })
    return
  }
  console.error(fallback, error)
  res.status(500).json({ success: false, message: fallback })
}

export async function createCourse(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    if (!userId) {
      res.status(401).json({ success: false, message: "Unauthorized" })
      return
    }
    const thumbnail = req.files?.thumbnailImage as UploadedFile | undefined
    const data = await createCourseService(userId, req.body, thumbnail)
    res.status(200).json({
      success: true,
      data,
      message: "Course Created Successfully",
    })
  } catch (error) {
    handleError(res, error, "Failed to create course")
  }
}

export async function editCourse(req: Request, res: Response): Promise<void> {
  try {
    const thumbnail = req.files?.thumbnailImage as UploadedFile | undefined
    const data = await editCourseService(req.body, thumbnail)
    res.json({ success: true, message: "Course updated successfully", data })
  } catch (error) {
    handleError(res, error, "Internal server error")
  }
}

export async function getAllCourses(_req: Request, res: Response): Promise<void> {
  try {
    const data = await getAllCoursesService()
    res.status(200).json({ success: true, data })
  } catch (error) {
    handleError(res, error, "Can't Fetch Course Data")
  }
}

export async function getCourseDetails(req: Request, res: Response): Promise<void> {
  try {
    const { courseId } = req.body as { courseId?: string }
    if (!courseId) {
      res.status(400).json({ success: false, message: "courseId is required" })
      return
    }
    const data = await getCourseDetailsService(courseId)
    res.status(200).json({ success: true, data })
  } catch (error) {
    handleError(res, error, "Could not fetch course details")
  }
}

export async function getFullCourseDetails(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    const { courseId } = req.body as { courseId?: string }
    if (!userId || !courseId) {
      res.status(400).json({ success: false, message: "courseId is required" })
      return
    }
    const data = await getFullCourseDetailsService(courseId, userId)
    res.status(200).json({ success: true, data })
  } catch (error) {
    handleError(res, error, "Could not fetch full course details")
  }
}

export async function getInstructorCourses(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    if (!userId) {
      res.status(401).json({ success: false, message: "Unauthorized" })
      return
    }
    const data = await getInstructorCoursesService(userId)
    res.status(200).json({ success: true, data })
  } catch (error) {
    handleError(res, error, "Failed to retrieve instructor courses")
  }
}

export async function deleteCourse(req: Request, res: Response): Promise<void> {
  try {
    const { courseId } = req.body as { courseId?: string }
    if (!courseId) {
      res.status(400).json({ success: false, message: "courseId is required" })
      return
    }
    await deleteCourseService(courseId)
    res.status(200).json({ success: true, message: "Course deleted successfully" })
  } catch (error) {
    handleError(res, error, "Server error")
  }
}

export async function createSection(req: Request, res: Response): Promise<void> {
  try {
    const { sectionName, courseId } = req.body as {
      sectionName?: string
      courseId?: string
    }
    if (!sectionName || !courseId) {
      res.status(400).json({ success: false, message: "Missing required properties" })
      return
    }
    const updatedCourse = await createSectionService(sectionName, courseId)
    res.status(200).json({
      success: true,
      message: "Section created successfully",
      updatedCourse,
    })
  } catch (error) {
    handleError(res, error, "Internal server error")
  }
}

export async function updateSection(req: Request, res: Response): Promise<void> {
  try {
    const { sectionName, sectionId, courseId } = req.body as {
      sectionName?: string
      sectionId?: string
      courseId?: string
    }
    if (!sectionName || !sectionId || !courseId) {
      res.status(400).json({ success: false, message: "Missing required properties" })
      return
    }
    const data = await updateSectionService(sectionId, sectionName, courseId)
    res.status(200).json({ success: true, message: "Section updated", data })
  } catch (error) {
    handleError(res, error, "Internal server error")
  }
}

export async function deleteSection(req: Request, res: Response): Promise<void> {
  try {
    const { sectionId, courseId } = req.body as {
      sectionId?: string
      courseId?: string
    }
    if (!sectionId || !courseId) {
      res.status(400).json({ success: false, message: "Missing required properties" })
      return
    }
    const data = await deleteSectionService(sectionId, courseId)
    res.status(200).json({ success: true, message: "Section deleted", data })
  } catch (error) {
    handleError(res, error, "Internal server error")
  }
}

export async function createSubSection(req: Request, res: Response): Promise<void> {
  try {
    const { sectionId, title, description } = req.body as {
      sectionId?: string
      title?: string
      description?: string
    }
    const video = req.files?.video as UploadedFile | undefined
    if (!sectionId || !title || !description || !video) {
      res.status(400).json({ success: false, message: "All Fields are Required" })
      return
    }
    const data = await createSubSectionService(sectionId, title, description, video)
    res.status(200).json({ success: true, data })
  } catch (error) {
    handleError(res, error, "Internal server error")
  }
}

export async function updateSubSection(req: Request, res: Response): Promise<void> {
  try {
    const { sectionId, subSectionId, title, description } = req.body as {
      sectionId?: string
      subSectionId?: string
      title?: string
      description?: string
    }
    if (!sectionId || !subSectionId) {
      res.status(400).json({ success: false, message: "Missing required properties" })
      return
    }
    const video = req.files?.video as UploadedFile | undefined
    const data = await updateSubSectionService(
      subSectionId,
      sectionId,
      { title, description },
      video
    )
    res.json({ success: true, message: "Section updated successfully", data })
  } catch (error) {
    handleError(res, error, "An error occurred while updating the section")
  }
}

export async function deleteSubSection(req: Request, res: Response): Promise<void> {
  try {
    const { subSectionId, sectionId } = req.body as {
      subSectionId?: string
      sectionId?: string
    }
    if (!subSectionId || !sectionId) {
      res.status(400).json({ success: false, message: "Missing required properties" })
      return
    }
    const data = await deleteSubSectionService(subSectionId, sectionId)
    res.json({ success: true, message: "SubSection deleted successfully", data })
  } catch (error) {
    handleError(res, error, "An error occurred while deleting the SubSection")
  }
}

export async function updateCourseProgress(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    const { courseId, subsectionId } = req.body as {
      courseId?: string
      subsectionId?: string
    }
    if (!userId || !courseId || !subsectionId) {
      res.status(400).json({ success: false, message: "Missing required fields" })
      return
    }
    await updateCourseProgressService(courseId, subsectionId, userId)
    res.status(200).json({ success: true, message: "Course progress updated" })
  } catch (error) {
    handleError(res, error, "Internal server error")
  }
}

export async function createCategory(req: Request, res: Response): Promise<void> {
  try {
    const { name, description } = req.body as {
      name?: string
      description?: string
    }
    if (!name) {
      res.status(400).json({ success: false, message: "All fields are required" })
      return
    }
    await createCategoryService(name, description)
    res.status(200).json({ success: true, message: "Categorys Created Successfully" })
  } catch (error) {
    handleError(res, error, "Could not create category")
  }
}

export async function showAllCategories(_req: Request, res: Response): Promise<void> {
  try {
    const data = await showAllCategoriesService()
    res.status(200).json({ success: true, data })
  } catch (error) {
    handleError(res, error, "Could not fetch categories")
  }
}

export async function categoryPageDetails(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { categoryId } = req.body as { categoryId?: string }
    if (!categoryId) {
      res.status(400).json({ success: false, message: "categoryId is required" })
      return
    }
    const data = await categoryPageDetailsService(categoryId)
    res.status(200).json({ success: true, data })
  } catch (error) {
    handleError(res, error, "Internal server error")
  }
}

export async function createRating(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    const { rating, review, courseId } = req.body as {
      rating?: number
      review?: string
      courseId?: string
    }
    if (!userId || !courseId || !rating || !review) {
      res.status(400).json({ success: false, message: "All fields are required" })
      return
    }
    const ratingReview = await createRatingService(userId, courseId, rating, review)
    res.status(200).json({
      success: true,
      message: "Rating and Review created Successfully",
      ratingReview,
    })
  } catch (error) {
    handleError(res, error, "Could not create rating")
  }
}

export async function getAverageRating(req: Request, res: Response): Promise<void> {
  try {
    const { courseId } = req.body as { courseId?: string }
    if (!courseId) {
      res.status(400).json({ success: false, message: "courseId is required" })
      return
    }
    const averageRating = await getAverageRatingService(courseId)
    res.status(200).json({ success: true, averageRating })
  } catch (error) {
    handleError(res, error, "Could not calculate average rating")
  }
}

export async function getAllRating(_req: Request, res: Response): Promise<void> {
  try {
    const data = await getAllRatingsService()
    res.status(200).json({
      success: true,
      message: "All reviews fetched successfully",
      data,
    })
  } catch (error) {
    handleError(res, error, "Could not fetch ratings")
  }
}
