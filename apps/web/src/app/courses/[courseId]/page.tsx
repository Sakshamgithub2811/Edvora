"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ACCOUNT_TYPE } from "@edvora/shared"
import { CheckCircle2, Globe, Info, PlayCircle } from "lucide-react"
import { toast } from "react-hot-toast"
import {
  ConfirmationModal,
  type ConfirmationModalData,
} from "@/components/common/ConfirmationModal"
import { Footer } from "@/components/common/Footer"
import { RatingStars } from "@/components/common/RatingStars"
import { fetchCourseDetails } from "@/services/operations/courseDetailsAPI"
import { BuyCourse } from "@/services/operations/studentFeaturesAPI"
import { useAppDispatch, useAppSelector } from "@/store"
import { addToCart } from "@/store/slices/cartSlice"
import { getAvgRating } from "@/utils/avgRating"
import { formatDate } from "@/utils/dateFormatter"

interface SubSectionItem {
  _id: string
  title: string
  timeDuration?: string
}

interface SectionItem {
  _id: string
  sectionName: string
  subSection: SubSectionItem[]
}

interface CourseDetail {
  _id: string
  courseName: string
  courseDescription: string
  whatYouWillLearn: string
  price: number
  thumbnail: string
  createdAt?: string
  instructions?: string[]
  studentsEnrolled?: string[]
  ratingAndReviews?: { rating?: number }[]
  instructor: {
    firstName: string
    lastName: string
    image?: string
    additionalDetails?: { about?: string }
  }
  courseContent: SectionItem[]
}

export default function CourseDetailsPage({
  params,
}: {
  params: Promise<{ courseId: string }>
}) {
  const { courseId } = use(params)
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { user } = useAppSelector((state) => state.profile)
  const { token } = useAppSelector((state) => state.auth)

  const [course, setCourse] = useState<CourseDetail | null>(null)
  const [totalDuration, setTotalDuration] = useState("")
  const [loading, setLoading] = useState(true)
  const [modalData, setModalData] = useState<ConfirmationModalData | null>(null)

  useEffect(() => {
    let active = true
    ;(async () => {
      setLoading(true)
      const res = (await fetchCourseDetails(courseId)) as {
        success?: boolean
        data?: { courseDetails?: CourseDetail; totalDuration?: string }
      } | null
      if (active && res?.success && res.data?.courseDetails) {
        setCourse(res.data.courseDetails)
        setTotalDuration(res.data.totalDuration ?? "")
      }
      if (active) setLoading(false)
    })()
    return () => {
      active = false
    }
  }, [courseId])

  if (loading) {
    return (
      <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-richblack-700 border-t-yellow-50" />
      </div>
    )
  }

  if (!course) {
    return (
      <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center text-richblack-200">
        Course not found.
      </div>
    )
  }

  const avgReviewCount = getAvgRating(course.ratingAndReviews)
  const totalLectures = course.courseContent.reduce(
    (acc, sec) => acc + (sec.subSection?.length ?? 0),
    0
  )
  const isEnrolled = user?._id
    ? course.studentsEnrolled?.includes(user._id)
    : false

  const handleBuyCourse = () => {
    if (token && user) {
      void BuyCourse(token, [courseId], user, router.push, dispatch)
      return
    }
    setModalData({
      text1: "You are not logged in!",
      text2: "Please login to purchase this course.",
      btn1Text: "Login",
      btn2Text: "Cancel",
      btn1Handler: () => router.push("/login"),
      btn2Handler: () => setModalData(null),
    })
  }

  const handleAddToCart = () => {
    if (user?.accountType === ACCOUNT_TYPE.INSTRUCTOR) {
      toast.error("You are an Instructor. You can't buy a course.")
      return
    }
    if (token) {
      dispatch(
        addToCart({
          _id: course._id,
          courseName: course.courseName,
          courseDescription: course.courseDescription,
          price: course.price,
          thumbnail: course.thumbnail,
          instructor: course.instructor,
          ratingAndReviews: course.ratingAndReviews,
        })
      )
      return
    }
    setModalData({
      text1: "You are not logged in!",
      text2: "Please login to add to cart.",
      btn1Text: "Login",
      btn2Text: "Cancel",
      btn1Handler: () => router.push("/login"),
      btn2Handler: () => setModalData(null),
    })
  }

  return (
    <div>
      <div className="relative w-full bg-richblack-800">
        <div className="mx-auto grid max-w-maxContent gap-8 px-4 py-12 lg:grid-cols-[1fr_380px]">
          <div className="flex flex-col justify-center gap-4 text-lg text-richblack-5">
            <h1 className="text-4xl font-bold">{course.courseName}</h1>
            <p className="text-richblack-200">{course.courseDescription}</p>
            <div className="flex flex-wrap items-center gap-2 text-md">
              <span className="text-yellow-25">{avgReviewCount}</span>
              <RatingStars Review_Count={avgReviewCount} Star_Size={20} />
              <span>({course.ratingAndReviews?.length ?? 0} reviews)</span>
              <span>{course.studentsEnrolled?.length ?? 0} students enrolled</span>
            </div>
            <p className="text-sm text-richblack-100">
              Created By {course.instructor.firstName} {course.instructor.lastName}
            </p>
            <div className="flex flex-wrap gap-5 text-sm text-richblack-200">
              <span className="flex items-center gap-2">
                <Info className="h-4 w-4" /> Created at {formatDate(course.createdAt)}
              </span>
              <span className="flex items-center gap-2">
                <Globe className="h-4 w-4" /> English
              </span>
            </div>
          </div>

          {/* Buy Card */}
          <div className="flex flex-col gap-4 rounded-xl border border-richblack-700 bg-richblack-700 p-5 text-richblack-5">
            <img
              src={course.thumbnail}
              alt={course.courseName}
              className="h-[200px] w-full rounded-xl object-cover"
            />
            <p className="text-3xl font-bold">Rs. {course.price}</p>
            <button
              type="button"
              onClick={
                isEnrolled
                  ? () => router.push("/dashboard/enrolled-courses")
                  : handleBuyCourse
              }
              className="yellowButton w-full"
            >
              {isEnrolled ? "Go To Course" : "Buy Now"}
            </button>
            {!isEnrolled && (
              <button
                type="button"
                onClick={handleAddToCart}
                className="blackButton w-full"
              >
                Add to Cart
              </button>
            )}
            <p className="text-center text-sm text-richblack-25">
              30-Day Money-Back Guarantee
            </p>
            {course.instructions && course.instructions.length > 0 && (
              <div>
                <p className="mb-2 text-lg font-semibold">This Course Includes:</p>
                <div className="flex flex-col gap-2 text-sm text-caribbeangreen-100">
                  {course.instructions.map((item) => (
                    <p key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4" /> {item}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="mx-auto max-w-maxContent px-4 py-12 text-richblack-5">
        <div className="max-w-[810px]">
          <div className="mb-8 rounded-lg border border-richblack-600 p-6">
            <h2 className="text-2xl font-semibold">What you&apos;ll learn</h2>
            <p className="mt-3 whitespace-pre-line text-richblack-200">
              {course.whatYouWillLearn}
            </p>
          </div>

          <h2 className="text-2xl font-semibold">Course Content</h2>
          <p className="mb-4 mt-1 text-sm text-richblack-300">
            {course.courseContent.length} section(s) • {totalLectures} lecture(s)
            {totalDuration ? ` • ${totalDuration} total length` : ""}
          </p>

          <div className="divide-y divide-richblack-700 rounded-lg border border-richblack-600">
            {course.courseContent.map((section) => (
              <details key={section._id} open className="bg-richblack-800/50">
                <summary className="flex cursor-pointer items-center justify-between bg-richblack-700 px-5 py-4 font-medium">
                  <span>{section.sectionName}</span>
                  <span className="text-sm text-yellow-25">
                    {section.subSection.length} lecture(s)
                  </span>
                </summary>
                <div className="divide-y divide-richblack-700 px-5">
                  {section.subSection.map((sub) => (
                    <div
                      key={sub._id}
                      className="flex items-center justify-between py-3 text-sm text-richblack-100"
                    >
                      <span className="flex items-center gap-2">
                        <PlayCircle className="h-4 w-4 text-yellow-50" />
                        {sub.title}
                      </span>
                      {sub.timeDuration && (
                        <span className="text-richblack-300">
                          {sub.timeDuration}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>

      <Footer />
      {modalData && <ConfirmationModal modalData={modalData} />}
    </div>
  )
}
