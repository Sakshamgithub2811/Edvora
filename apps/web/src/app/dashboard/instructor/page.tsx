"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { fetchInstructorCourses } from "@/services/operations/courseDetailsAPI"
import { getInstructorData } from "@/services/operations/profileAPI"
import { useAppSelector } from "@/store"

interface InstructorStatCourse {
  _id: string
  courseName: string
  totalStudentsEnrolled?: number
  totalAmountGenerated?: number
}

interface InstructorCourseCard {
  _id: string
  courseName: string
  thumbnail: string
  price: number
  studentsEnrolled?: unknown[]
}

export default function InstructorDashboardPage() {
  const { token } = useAppSelector((state) => state.auth)
  const { user } = useAppSelector((state) => state.profile)
  const [loading, setLoading] = useState(true)
  const [instructorData, setInstructorData] = useState<InstructorStatCourse[]>(
    []
  )
  const [courses, setCourses] = useState<InstructorCourseCard[]>([])

  useEffect(() => {
    if (!token) return
    let active = true
    ;(async () => {
      setLoading(true)
      const [stats, list] = await Promise.all([
        getInstructorData(token),
        fetchInstructorCourses(token),
      ])
      if (active) {
        setInstructorData(stats as InstructorStatCourse[])
        setCourses(list as InstructorCourseCard[])
        setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [token])

  const totalAmount = instructorData.reduce(
    (acc, curr) => acc + (curr.totalAmountGenerated ?? 0),
    0
  )
  const totalStudents = instructorData.reduce(
    (acc, curr) => acc + (curr.totalStudentsEnrolled ?? 0),
    0
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-richblack-5">
          Hi {user?.firstName} 👋
        </h1>
        <p className="font-medium text-richblack-200">
          Let&apos;s start something new
        </p>
      </div>

      {loading ? (
        <div className="grid min-h-[30vh] place-items-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-richblack-700 border-t-yellow-50" />
        </div>
      ) : courses.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 rounded-lg bg-richblack-800 p-6 sm:grid-cols-3">
            <div>
              <p className="text-sm text-richblack-300">Total Courses</p>
              <p className="text-3xl font-semibold text-richblack-5">
                {courses.length}
              </p>
            </div>
            <div>
              <p className="text-sm text-richblack-300">Total Students</p>
              <p className="text-3xl font-semibold text-richblack-5">
                {totalStudents}
              </p>
            </div>
            <div>
              <p className="text-sm text-richblack-300">Total Income</p>
              <p className="text-3xl font-semibold text-yellow-50">
                Rs. {totalAmount}
              </p>
            </div>
          </div>

          <div className="rounded-lg bg-richblack-800 p-6">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-lg font-bold text-richblack-5">Your Courses</p>
              <Link
                href="/dashboard/my-courses"
                className="text-xs font-semibold text-yellow-50"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {courses.slice(0, 3).map((course) => (
                <div key={course._id} className="space-y-2">
                  <img
                    src={course.thumbnail}
                    alt={course.courseName}
                    className="h-[180px] w-full rounded-md object-cover"
                  />
                  <p className="text-sm font-medium text-richblack-50">
                    {course.courseName}
                  </p>
                  <p className="text-xs text-richblack-300">
                    {course.studentsEnrolled?.length ?? 0} students • Rs.{" "}
                    {course.price}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-md bg-richblack-800 p-10 text-center">
          <p className="text-xl font-bold text-richblack-5">
            You have not created any courses yet
          </p>
          <Link
            href="/dashboard/add-course"
            className="mt-2 inline-block text-lg font-semibold text-yellow-50"
          >
            Create a course
          </Link>
        </div>
      )}
    </div>
  )
}
