"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getUserEnrolledCourses } from "@/services/operations/profileAPI"
import { useAppSelector } from "@/store"

interface EnrolledCourseItem {
  _id: string
  courseName: string
  courseDescription: string
  thumbnail: string
  totalDuration?: string
  progressPercentage?: number
  courseContent?: {
    _id: string
    subSection?: { _id: string }[]
  }[]
}

export default function EnrolledCoursesPage() {
  const { token } = useAppSelector((state) => state.auth)
  const router = useRouter()
  const [courses, setCourses] = useState<EnrolledCourseItem[] | null>(null)

  useEffect(() => {
    if (!token) return
    let active = true
    ;(async () => {
      const res = (await getUserEnrolledCourses(token)) as EnrolledCourseItem[]
      if (active) setCourses(res)
    })()
    return () => {
      active = false
    }
  }, [token])

  return (
    <div>
      <h1 className="text-3xl font-medium text-richblack-5">
        Enrolled Courses
      </h1>
      {!courses ? (
        <div className="grid min-h-[40vh] place-items-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-richblack-700 border-t-yellow-50" />
        </div>
      ) : courses.length === 0 ? (
        <p className="grid h-[20vh] w-full place-content-center text-richblack-5">
          You have not enrolled in any course yet.
        </p>
      ) : (
        <div className="my-8 text-richblack-5">
          <div className="flex rounded-t-lg bg-richblack-500 text-sm font-medium">
            <p className="w-[45%] px-5 py-3">Course Name</p>
            <p className="w-1/4 px-2 py-3">Duration</p>
            <p className="flex-1 px-2 py-3">Progress</p>
          </div>
          {courses.map((course, i) => {
            const firstSection = course.courseContent?.[0]
            const firstSub = firstSection?.subSection?.[0]
            const progress = course.progressPercentage ?? 0

            return (
              <div
                key={course._id}
                className={`flex items-center border border-richblack-700 ${
                  i === courses.length - 1 ? "rounded-b-lg" : ""
                }`}
              >
                <div
                  className="flex w-[45%] cursor-pointer items-center gap-4 px-5 py-3"
                  onClick={() => {
                    if (firstSection?._id && firstSub?._id) {
                      router.push(
                        `/view-course/${course._id}/section/${firstSection._id}/sub-section/${firstSub._id}`
                      )
                    }
                  }}
                >
                  <img
                    src={course.thumbnail}
                    alt={course.courseName}
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <div className="flex max-w-xs flex-col gap-1">
                    <p className="font-semibold">{course.courseName}</p>
                    <p className="text-xs text-richblack-300">
                      {course.courseDescription.slice(0, 55)}
                      {course.courseDescription.length > 55 ? "..." : ""}
                    </p>
                  </div>
                </div>
                <div className="w-1/4 px-2 py-3 text-sm">
                  {course.totalDuration ?? "—"}
                </div>
                <div className="flex w-1/5 flex-col gap-2 px-2 py-3">
                  <p className="text-xs">Progress: {progress}%</p>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-richblack-700">
                    <div
                      className="h-full rounded-full bg-caribbeangreen-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
