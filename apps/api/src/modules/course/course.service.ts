import { COURSE_STATUS } from "@edvora/shared"
import { prisma } from "../../config/prisma.js"
import { uploadImageToCloudinary, type UploadedFileLike } from "../../utils/imageUploader.js"
import { convertSecondsToDuration } from "../../utils/secToDuration.js"
import { withMongoId } from "../../utils/serialize.js"
import { ServiceError } from "../auth/auth.service.js"

const FOLDER = process.env.FOLDER_NAME ?? "edvora"

function parseArrayField(val: unknown): string[] {
  if (Array.isArray(val)) return val.map(String)
  if (typeof val === "string") {
    try {
      const parsed = JSON.parse(val)
      if (Array.isArray(parsed)) return parsed.map(String)
    } catch {
      return val ? [val] : []
    }
  }
  return []
}

export async function createCourseService(
  instructorId: string,
  body: Record<string, unknown>,
  thumbnail?: UploadedFileLike
) {
  const courseName = String(body.courseName ?? "")
  const courseDescription = String(body.courseDescription ?? "")
  const whatYouWillLearn = String(body.whatYouWillLearn ?? "")
  const price = Number(body.price ?? 0)
  const categoryId = String(body.category ?? "")
  const tag = parseArrayField(body.tag)
  const instructions = parseArrayField(body.instructions)
  const status =
    body.status === COURSE_STATUS.PUBLISHED
      ? COURSE_STATUS.PUBLISHED
      : COURSE_STATUS.DRAFT

  if (!courseName || !courseDescription || !categoryId || !thumbnail) {
    throw new ServiceError(400, "All Fields are Mandatory")
  }

  const category = await prisma.category.findUnique({ where: { id: categoryId } })
  if (!category) throw new ServiceError(404, "Category Details Not Found")

  const uploaded = await uploadImageToCloudinary(thumbnail, FOLDER)

  const course = await prisma.course.create({
    data: {
      courseName,
      courseDescription,
      whatYouWillLearn,
      price,
      thumbnail: uploaded.secure_url,
      tag,
      instructions,
      status,
      instructorId,
      categoryId: category.id,
    },
  })

  return withMongoId(course)
}

export async function editCourseService(
  body: Record<string, unknown>,
  thumbnail?: UploadedFileLike
) {
  const courseId = String(body.courseId ?? "")
  if (!courseId) throw new ServiceError(400, "Course ID is required")

  const existing = await prisma.course.findUnique({ where: { id: courseId } })
  if (!existing) throw new ServiceError(404, "Course not found")

  const data: Record<string, unknown> = {}
  if (body.courseName !== undefined) data.courseName = String(body.courseName)
  if (body.courseDescription !== undefined)
    data.courseDescription = String(body.courseDescription)
  if (body.whatYouWillLearn !== undefined)
    data.whatYouWillLearn = String(body.whatYouWillLearn)
  if (body.price !== undefined) data.price = Number(body.price)
  if (body.category !== undefined) data.categoryId = String(body.category)
  if (body.status !== undefined) data.status = String(body.status)
  if (body.tag !== undefined) data.tag = parseArrayField(body.tag)
  if (body.instructions !== undefined)
    data.instructions = parseArrayField(body.instructions)

  if (thumbnail) {
    const uploaded = await uploadImageToCloudinary(thumbnail, FOLDER)
    data.thumbnail = uploaded.secure_url
  }

  const updated = await prisma.course.update({
    where: { id: courseId },
    data,
    include: {
      instructor: { include: { additionalDetails: true } },
      category: true,
      ratingAndReviews: true,
      courseContent: { include: { subSection: true } },
    },
  })

  return withMongoId(updated)
}

export async function getAllCoursesService() {
  const courses = await prisma.course.findMany({
    where: { status: COURSE_STATUS.PUBLISHED },
    include: {
      instructor: { select: { id: true, firstName: true, lastName: true, image: true } },
      ratingAndReviews: { select: { rating: true } },
    },
    orderBy: { createdAt: "desc" },
  })
  return withMongoId(courses)
}

export async function getCourseDetailsService(courseId: string) {
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      instructor: { include: { additionalDetails: true } },
      category: true,
      ratingAndReviews: true,
      studentsEnrolled: { select: { id: true } },
      courseContent: {
        orderBy: { order: "asc" },
        include: { subSection: { orderBy: { order: "asc" } } },
      },
    },
  })

  if (!course) {
    throw new ServiceError(400, `Could not find course with id: ${courseId}`)
  }

  let totalDurationInSeconds = 0
  for (const sec of course.courseContent) {
    for (const sub of sec.subSection) {
      totalDurationInSeconds += Number.parseInt(sub.timeDuration ?? "0", 10) || 0
    }
  }

  return {
    courseDetails: withMongoId({
      ...course,
      studentsEnrolled: course.studentsEnrolled.map((s) => s.id),
    }),
    totalDuration: convertSecondsToDuration(totalDurationInSeconds),
  }
}

export async function getFullCourseDetailsService(
  courseId: string,
  userId: string
) {
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      instructor: { include: { additionalDetails: true } },
      category: true,
      ratingAndReviews: true,
      courseContent: {
        orderBy: { order: "asc" },
        include: { subSection: { orderBy: { order: "asc" } } },
      },
    },
  })
  if (!course) {
    throw new ServiceError(400, `Could not find course with id: ${courseId}`)
  }

  const progress = await prisma.courseProgress.findUnique({
    where: { courseId_userId: { courseId, userId } },
    include: { completedVideos: { select: { id: true } } },
  })

  let totalDurationInSeconds = 0
  for (const sec of course.courseContent) {
    for (const sub of sec.subSection) {
      totalDurationInSeconds += Number.parseInt(sub.timeDuration ?? "0", 10) || 0
    }
  }

  return {
    courseDetails: withMongoId(course),
    totalDuration: convertSecondsToDuration(totalDurationInSeconds),
    completedVideos: progress?.completedVideos.map((v) => v.id) ?? [],
  }
}

export async function getInstructorCoursesService(instructorId: string) {
  const courses = await prisma.course.findMany({
    where: { instructorId },
    include: { studentsEnrolled: { select: { id: true } } },
    orderBy: { createdAt: "desc" },
  })
  return withMongoId(courses)
}

export async function deleteCourseService(courseId: string) {
  const course = await prisma.course.findUnique({ where: { id: courseId } })
  if (!course) throw new ServiceError(404, "Course not found")
  await prisma.course.delete({ where: { id: courseId } })
}

export async function createSectionService(sectionName: string, courseId: string) {
  const count = await prisma.section.count({ where: { courseId } })
  await prisma.section.create({
    data: { sectionName, courseId, order: count },
  })
  const updatedCourse = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      courseContent: {
        orderBy: { order: "asc" },
        include: { subSection: { orderBy: { order: "asc" } } },
      },
    },
  })
  return withMongoId(updatedCourse)
}

export async function updateSectionService(
  sectionId: string,
  sectionName: string,
  courseId: string
) {
  await prisma.section.update({
    where: { id: sectionId },
    data: { sectionName },
  })
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      courseContent: {
        orderBy: { order: "asc" },
        include: { subSection: { orderBy: { order: "asc" } } },
      },
    },
  })
  return withMongoId(course)
}

export async function deleteSectionService(sectionId: string, courseId: string) {
  await prisma.section.delete({ where: { id: sectionId } })
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      courseContent: {
        orderBy: { order: "asc" },
        include: { subSection: { orderBy: { order: "asc" } } },
      },
    },
  })
  return withMongoId(course)
}

export async function createSubSectionService(
  sectionId: string,
  title: string,
  description: string,
  video?: UploadedFileLike
) {
  if (!video) throw new ServiceError(400, "Video file is required")
  const upload = await uploadImageToCloudinary(video, FOLDER)
  const count = await prisma.subSection.count({ where: { sectionId } })

  await prisma.subSection.create({
    data: {
      sectionId,
      title,
      description,
      timeDuration: String(upload.duration ?? "0"),
      videoUrl: upload.secure_url,
      order: count,
    },
  })

  const updatedSection = await prisma.section.findUnique({
    where: { id: sectionId },
    include: { subSection: { orderBy: { order: "asc" } } },
  })
  return withMongoId(updatedSection)
}

export async function updateSubSectionService(
  subSectionId: string,
  sectionId: string,
  input: { title?: string; description?: string },
  video?: UploadedFileLike
) {
  const data: Record<string, unknown> = {}
  if (input.title !== undefined) data.title = input.title
  if (input.description !== undefined) data.description = input.description
  if (video) {
    const upload = await uploadImageToCloudinary(video, FOLDER)
    data.videoUrl = upload.secure_url
    data.timeDuration = String(upload.duration ?? "0")
  }

  await prisma.subSection.update({ where: { id: subSectionId }, data })
  const updatedSection = await prisma.section.findUnique({
    where: { id: sectionId },
    include: { subSection: { orderBy: { order: "asc" } } },
  })
  return withMongoId(updatedSection)
}

export async function deleteSubSectionService(
  subSectionId: string,
  sectionId: string
) {
  await prisma.subSection.delete({ where: { id: subSectionId } })
  const updatedSection = await prisma.section.findUnique({
    where: { id: sectionId },
    include: { subSection: { orderBy: { order: "asc" } } },
  })
  return withMongoId(updatedSection)
}

export async function updateCourseProgressService(
  courseId: string,
  subsectionId: string,
  userId: string
) {
  const sub = await prisma.subSection.findUnique({ where: { id: subsectionId } })
  if (!sub) throw new ServiceError(404, "Invalid subsection")

  const progress = await prisma.courseProgress.upsert({
    where: { courseId_userId: { courseId, userId } },
    update: {},
    create: { courseId, userId },
    include: { completedVideos: { where: { id: subsectionId } } },
  })

  if (progress.completedVideos.length > 0) {
    throw new ServiceError(400, "Subsection already completed")
  }

  await prisma.courseProgress.update({
    where: { id: progress.id },
    data: {
      completedVideos: { connect: { id: subsectionId } },
    },
  })
}

export async function createCategoryService(name: string, description?: string) {
  const cat = await prisma.category.create({
    data: { name, description },
  })
  return withMongoId(cat)
}

export async function showAllCategoriesService() {
  const cats = await prisma.category.findMany({
    include: { courses: { select: { id: true } } },
    orderBy: { name: "asc" },
  })
  return withMongoId(cats)
}

export async function categoryPageDetailsService(categoryId: string) {
  const selectedCategory = await prisma.category.findUnique({
    where: { id: categoryId },
    include: {
      courses: {
        where: { status: COURSE_STATUS.PUBLISHED },
        include: {
          instructor: { select: { firstName: true, lastName: true } },
          ratingAndReviews: { select: { rating: true } },
        },
      },
    },
  })

  if (!selectedCategory) {
    throw new ServiceError(404, "Category not found")
  }

  const differentCategory = await prisma.category.findFirst({
    where: { id: { not: categoryId } },
    include: {
      courses: {
        where: { status: COURSE_STATUS.PUBLISHED },
        include: {
          instructor: { select: { firstName: true, lastName: true } },
          ratingAndReviews: { select: { rating: true } },
        },
      },
    },
  })

  const mostSellingCourses = await prisma.course.findMany({
    where: { status: COURSE_STATUS.PUBLISHED },
    include: {
      instructor: { select: { firstName: true, lastName: true } },
      ratingAndReviews: { select: { rating: true } },
      studentsEnrolled: { select: { id: true } },
    },
    orderBy: { studentsEnrolled: { _count: "desc" } },
    take: 10,
  })

  return withMongoId({
    selectedCategory,
    differentCategory,
    mostSellingCourses,
  })
}

export async function createRatingService(
  userId: string,
  courseId: string,
  rating: number,
  review: string
) {
  const enrolled = await prisma.course.findFirst({
    where: {
      id: courseId,
      studentsEnrolled: { some: { id: userId } },
    },
  })
  if (!enrolled) {
    throw new ServiceError(404, "Student is not enrolled in this course")
  }

  const existing = await prisma.ratingAndReview.findUnique({
    where: { userId_courseId: { userId, courseId } },
  })
  if (existing) {
    throw new ServiceError(403, "Course is already reviewed by the user")
  }

  const created = await prisma.ratingAndReview.create({
    data: { userId, courseId, rating, review },
  })
  return withMongoId(created)
}

export async function getAverageRatingService(courseId: string) {
  const agg = await prisma.ratingAndReview.aggregate({
    where: { courseId },
    _avg: { rating: true },
  })
  return agg._avg.rating ?? 0
}

export async function getAllRatingsService() {
  const ratings = await prisma.ratingAndReview.findMany({
    orderBy: { rating: "desc" },
    include: {
      user: { select: { firstName: true, lastName: true, email: true, image: true } },
      course: { select: { courseName: true } },
    },
  })
  return withMongoId(ratings)
}
