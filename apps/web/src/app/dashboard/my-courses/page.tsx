"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, Trash2 } from "lucide-react"
import { IconBtn } from "@/components/common/IconBtn"
import {
  deleteCourse,
  fetchInstructorCourses,
} from "@/services/operations/courseDetailsAPI"
import { useAppSelector } from "@/store"

interface InstructorCourseItem {
  _id: string
  courseName: string
  courseDescription: string
  thumbnail: string
  price: number
  status: string
}

export default function MyCoursesPage() {
  const { token } = useAppSelector((state) => state.auth)
  const router = useRouter()
  const [courses, setCourses] = useState<InstructorCourseItem[]>([])
  const [loading, setLoading] = useState(true)

  const loadCourses = async () => {
    if (!token) return
    setLoading(true)
    const res = (await fetchInstructorCourses(token)) as InstructorCourseItem[]
    setCourses(res)
    setLoading(false)
  }

  useEffect(() => {
    void loadCourses()
  }, [token])

  const handleDelete = async (courseId: string) => {
    if (!token) return
    await deleteCourse({ courseId }, token)
    await loadCourses()
  }

  return (
    <div>
      <div className="mb-10 flex items-center justify-between">
        <h1 className="text-3xl font-medium text-richblack-5">My Courses</h1>
        <IconBtn
          text="Add Course"
          onclick={() => router.push("/dashboard/add-course")}
        >
          <Plus className="h-4 w-4" />
        </IconBtn>
      </div>

      {loading ? (
        <div className="grid min-h-[30vh] place-items-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-richblack-700 border-t-yellow-50" />
        </div>
      ) : courses.length === 0 ? (
        <p className="py-12 text-center text-lg text-richblack-300">
          No courses created yet.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-richblack-700">
          <table className="w-full text-left text-sm text-richblack-100">
            <thead className="border-b border-richblack-700 bg-richblack-800 text-xs uppercase text-richblack-300">
              <tr>
                <th className="px-6 py-3">Course</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Price</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-richblack-700">
              {courses.map((course) => (
                <tr key={course._id} className="bg-richblack-900/60">
                  <td className="flex items-center gap-4 px-6 py-4">
                    <img
                      src={course.thumbnail}
                      alt={course.courseName}
                      className="h-16 w-28 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-semibold text-richblack-5">
                        {course.courseName}
                      </p>
                      <p className="text-xs text-richblack-300">
                        {course.courseDescription.slice(0, 60)}...
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-richblack-700 px-3 py-1 text-xs font-medium text-yellow-50">
                      {course.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">₹ {course.price}</td>
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => handleDelete(course._id)}
                      className="text-pink-200 hover:text-pink-100"
                      title="Delete Course"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
