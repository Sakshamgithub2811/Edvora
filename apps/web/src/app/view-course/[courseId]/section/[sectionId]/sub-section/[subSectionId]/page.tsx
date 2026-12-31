"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { CheckCircle2, ChevronLeft, PlayCircle } from "lucide-react"
import { IconBtn } from "@/components/common/IconBtn"
import { PrivateRoute } from "@/components/core/Auth/PrivateRoute"
import {
  getFullDetailsOfCourse,
  markLectureAsComplete,
} from "@/services/operations/courseDetailsAPI"
import { useAppDispatch, useAppSelector } from "@/store"
import {
  setCompletedLectures,
  setCourseSectionData,
  setEntireCourseData,
  updateCompletedLectures,
} from "@/store/slices/viewCourseSlice"

interface SubSectionData {
  _id: string
  title: string
  description: string
  videoUrl: string
}

interface SectionData {
  _id: string
  sectionName: string
  subSection: SubSectionData[]
}

export default function ViewCourseLecturePage({
  params,
}: {
  params: Promise<{
    courseId: string
    sectionId: string
    subSectionId: string
  }>
}) {
  const { courseId, sectionId, subSectionId } = use(params)
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { token } = useAppSelector((state) => state.auth)
  const { courseSectionData, completedLectures } = useAppSelector(
    (state) => state.viewCourse
  )
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token) return
    let active = true
    ;(async () => {
      setLoading(true)
      const data = (await getFullDetailsOfCourse(courseId, token)) as {
        courseDetails?: { courseContent?: SectionData[] }
        completedVideos?: string[]
      } | null
      if (active && data?.courseDetails) {
        dispatch(setCourseSectionData(data.courseDetails.courseContent ?? []))
        dispatch(setEntireCourseData(data.courseDetails))
        dispatch(setCompletedLectures(data.completedVideos ?? []))
      }
      if (active) setLoading(false)
    })()
    return () => {
      active = false
    }
  }, [courseId, token, dispatch])

  const sections = courseSectionData as SectionData[]
  const currentSection = sections.find((s) => s._id === sectionId)
  const currentVideo = currentSection?.subSection.find(
    (sub) => sub._id === subSectionId
  )
  const isCompleted = completedLectures.includes(subSectionId)

  const handleMarkComplete = async () => {
    if (!token) return
    const ok = await markLectureAsComplete(
      { courseId, subsectionId: subSectionId },
      token
    )
    if (ok) {
      dispatch(updateCompletedLectures(subSectionId))
    }
  }

  return (
    <PrivateRoute>
      <div className="flex min-h-[calc(100vh-3.5rem)] flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full border-r border-richblack-700 bg-richblack-800 md:w-[300px]">
          <div className="flex items-center justify-between border-b border-richblack-600 p-4">
            <button
              type="button"
              onClick={() => router.push("/dashboard/enrolled-courses")}
              className="flex items-center gap-1 text-sm text-richblack-200 hover:text-richblack-5"
            >
              <ChevronLeft className="h-4 w-4" /> Back
            </button>
          </div>
          <div className="divide-y divide-richblack-700">
            {sections.map((sec) => (
              <div key={sec._id} className="p-3">
                <p className="mb-2 text-sm font-semibold text-richblack-5">
                  {sec.sectionName}
                </p>
                <div className="space-y-1">
                  {sec.subSection.map((sub) => {
                    const active = sub._id === subSectionId
                    const done = completedLectures.includes(sub._id)
                    return (
                      <button
                        key={sub._id}
                        type="button"
                        onClick={() =>
                          router.push(
                            `/view-course/${courseId}/section/${sec._id}/sub-section/${sub._id}`
                          )
                        }
                        className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-xs ${
                          active
                            ? "bg-yellow-200 font-semibold text-richblack-900"
                            : "text-richblack-200 hover:bg-richblack-700"
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-caribbeangreen-200" />
                        ) : (
                          <PlayCircle className="h-4 w-4 shrink-0" />
                        )}
                        <span className="truncate">{sub.title}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Video Player */}
        <main className="flex-1 p-6">
          {loading ? (
            <div className="grid min-h-[50vh] place-items-center">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-richblack-700 border-t-yellow-50" />
            </div>
          ) : currentVideo ? (
            <div className="space-y-5">
              <div className="overflow-hidden rounded-xl border border-richblack-700 bg-black">
                <video
                  key={currentVideo.videoUrl}
                  src={currentVideo.videoUrl}
                  controls
                  playsInline
                  className="aspect-video w-full"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-semibold text-richblack-5">
                    {currentVideo.title}
                  </h1>
                  <p className="mt-1 text-sm text-richblack-200">
                    {currentVideo.description}
                  </p>
                </div>
                {!isCompleted && (
                  <IconBtn
                    text="Mark As Completed"
                    onclick={handleMarkComplete}
                  />
                )}
              </div>
            </div>
          ) : (
            <p className="text-richblack-300">Select a lecture to start watching.</p>
          )}
        </main>
      </div>
    </PrivateRoute>
  )
}
