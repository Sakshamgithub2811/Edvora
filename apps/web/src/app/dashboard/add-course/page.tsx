"use client"

import { useEffect, useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { COURSE_STATUS } from "@edvora/shared"
import { IconBtn } from "@/components/common/IconBtn"
import {
  addCourseDetails,
  fetchCourseCategories,
} from "@/services/operations/courseDetailsAPI"
import { useAppSelector } from "@/store"

interface CategoryOption {
  _id: string
  name: string
}

export default function AddCoursePage() {
  const { token } = useAppSelector((state) => state.auth)
  const router = useRouter()
  const [categories, setCategories] = useState<CategoryOption[]>([])
  const [courseTitle, setCourseTitle] = useState("")
  const [courseShortDesc, setCourseShortDesc] = useState("")
  const [coursePrice, setCoursePrice] = useState("")
  const [courseCategory, setCourseCategory] = useState("")
  const [courseBenefits, setCourseBenefits] = useState("")
  const [thumbnail, setThumbnail] = useState<File | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    ;(async () => {
      const list = (await fetchCourseCategories()) as CategoryOption[]
      setCategories(list)
    })()
  }, [])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!token || !thumbnail) return
    setSubmitting(true)
    const formData = new FormData()
    formData.append("courseName", courseTitle)
    formData.append("courseDescription", courseShortDesc)
    formData.append("price", coursePrice)
    formData.append("category", courseCategory)
    formData.append("whatYouWillLearn", courseBenefits)
    formData.append("status", COURSE_STATUS.DRAFT)
    formData.append("thumbnailImage", thumbnail)
    const created = await addCourseDetails(formData, token)
    setSubmitting(false)
    if (created) {
      router.push("/dashboard/my-courses")
    }
  }

  return (
    <div className="flex w-full items-start gap-x-6">
      <div className="flex flex-1 flex-col">
        <h1 className="mb-10 text-3xl font-medium text-richblack-5">
          Add Course
        </h1>
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-lg border border-richblack-700 bg-richblack-800 p-6"
        >
          <label className="flex flex-col gap-2">
            <span className="lable-style">Course Title *</span>
            <input
              required
              type="text"
              placeholder="Enter Course Title"
              className="form-style"
              value={courseTitle}
              onChange={(e) => setCourseTitle(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="lable-style">Course Short Description *</span>
            <textarea
              required
              rows={4}
              placeholder="Enter Description"
              className="form-style"
              value={courseShortDesc}
              onChange={(e) => setCourseShortDesc(e.target.value)}
            />
          </label>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="lable-style">Course Price (INR) *</span>
              <input
                required
                type="number"
                placeholder="Enter Price"
                className="form-style"
                value={coursePrice}
                onChange={(e) => setCoursePrice(e.target.value)}
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="lable-style">Course Category *</span>
              <select
                required
                className="form-style"
                value={courseCategory}
                onChange={(e) => setCourseCategory(e.target.value)}
              >
                <option value="" disabled>
                  Choose a Category
                </option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="flex flex-col gap-2">
            <span className="lable-style">Benefits of the course *</span>
            <textarea
              required
              rows={3}
              placeholder="Enter benefits of the course"
              className="form-style"
              value={courseBenefits}
              onChange={(e) => setCourseBenefits(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="lable-style">Course Thumbnail *</span>
            <input
              required
              type="file"
              accept="image/*"
              className="form-style"
              onChange={(e) => setThumbnail(e.target.files?.[0] ?? null)}
            />
          </label>
          <div className="flex justify-end">
            <IconBtn
              type="submit"
              disabled={submitting}
              text={submitting ? "Saving..." : "Create Course"}
            />
          </div>
        </form>
      </div>

      <div className="sticky top-10 hidden max-w-[360px] flex-1 rounded-md border border-richblack-700 bg-richblack-800 p-6 xl:block">
        <p className="mb-6 text-lg text-richblack-5">⚡ Course Upload Tips</p>
        <ul className="ml-5 list-disc space-y-3 text-xs text-richblack-100">
          <li>Set the Course Price option or make it free.</li>
          <li>Standard size for the course thumbnail is 1024x576.</li>
          <li>Video section controls the course overview video.</li>
          <li>Course Builder is where you create &amp; organize a course.</li>
        </ul>
      </div>
    </div>
  )
}
