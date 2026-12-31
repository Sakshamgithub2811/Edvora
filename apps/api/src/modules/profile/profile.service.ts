import { prisma } from "../../config/prisma.js"
import { uploadImageToCloudinary, type UploadedFileLike } from "../../utils/imageUploader.js"
import { convertSecondsToDuration } from "../../utils/secToDuration.js"
import { withMongoId } from "../../utils/serialize.js"
import { ServiceError } from "../auth/auth.service.js"

export async function updateProfileService(
  userId: string,
  input: {
    firstName?: string
    lastName?: string
    dateOfBirth?: string
    about?: string
    contactNumber?: string
    gender?: string
  }
) {
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) throw new ServiceError(404, "User not found")

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: {
      ...(input.firstName ? { firstName: input.firstName } : {}),
      ...(input.lastName ? { lastName: input.lastName } : {}),
      additionalDetails: {
        update: {
          ...(input.dateOfBirth !== undefined ? { dateOfBirth: input.dateOfBirth } : {}),
          ...(input.about !== undefined ? { about: input.about } : {}),
          ...(input.contactNumber !== undefined
            ? { contactNumber: String(input.contactNumber) }
            : {}),
          ...(input.gender !== undefined ? { gender: input.gender } : {}),
        },
      },
    },
    include: { additionalDetails: true },
  })

  const { password: _pwd, ...safeUser } = updatedUser
  return withMongoId(safeUser)
}

export async function deleteAccountService(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) throw new ServiceError(404, "User not found")
  await prisma.user.delete({ where: { id: userId } })
}

export async function getAllUserDetailsService(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { additionalDetails: true },
  })
  if (!user) throw new ServiceError(404, "User not found")
  const { password: _pwd, ...safeUser } = user
  return withMongoId(safeUser)
}

export async function updateDisplayPictureService(
  userId: string,
  file: UploadedFileLike
) {
  const upload = await uploadImageToCloudinary(
    file,
    process.env.FOLDER_NAME ?? "edvora",
    1000,
    1000
  )
  const updated = await prisma.user.update({
    where: { id: userId },
    data: { image: upload.secure_url },
    include: { additionalDetails: true },
  })
  const { password: _pwd, ...safeUser } = updated
  return withMongoId(safeUser)
}

export async function getEnrolledCoursesService(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      enrollments: {
        include: {
          courseContent: {
            orderBy: { order: "asc" },
            include: { subSection: { orderBy: { order: "asc" } } },
          },
        },
      },
    },
  })
  if (!user) throw new ServiceError(404, `Could not find user with id: ${userId}`)

  const progressRecords = await prisma.courseProgress.findMany({
    where: { userId },
    include: { completedVideos: { select: { id: true } } },
  })

  const progressMap = new Map(
    progressRecords.map((p) => [p.courseId, p.completedVideos.length])
  )

  const courses = user.enrollments.map((course) => {
    let totalDurationSeconds = 0
    let totalSubSections = 0

    for (const sec of course.courseContent) {
      for (const sub of sec.subSection) {
        totalDurationSeconds += Number.parseInt(sub.timeDuration ?? "0", 10) || 0
        totalSubSections++
      }
    }

    const completedCount = progressMap.get(course.id) ?? 0
    const progressPercentage =
      totalSubSections === 0
        ? 100
        : Math.round((completedCount / totalSubSections) * 10000) / 100

    return {
      ...course,
      totalDuration: convertSecondsToDuration(totalDurationSeconds),
      progressPercentage,
    }
  })

  return withMongoId(courses)
}

export async function instructorDashboardService(instructorId: string) {
  const courses = await prisma.course.findMany({
    where: { instructorId },
    include: { studentsEnrolled: { select: { id: true } } },
  })

  return courses.map((course) => {
    const totalStudentsEnrolled = course.studentsEnrolled.length
    const totalAmountGenerated = totalStudentsEnrolled * course.price
    return withMongoId({
      id: course.id,
      courseName: course.courseName,
      courseDescription: course.courseDescription,
      totalStudentsEnrolled,
      totalAmountGenerated,
    })
  })
}
