"use client"

import Link from "next/link"
import { RatingStars } from "@/components/common/RatingStars"
import { getAvgRating } from "@/utils/avgRating"

export interface CatalogCourse {
  _id: string
  courseName: string
  thumbnail: string
  price: number
  instructor?: {
    firstName?: string
    lastName?: string
  }
  ratingAndReviews?: { rating?: number }[]
}

export function CourseCard({
  course,
  heightClass = "h-[250px]",
}: {
  course: CatalogCourse
  heightClass?: string
}) {
  const avgReviewCount = getAvgRating(course.ratingAndReviews)

  return (
    <Link href={`/courses/${course._id}`} className="group block">
      <div className="overflow-hidden rounded-xl border border-richblack-700 bg-richblack-800/60 transition duration-200 group-hover:border-yellow-50/60">
        <img
          src={course.thumbnail}
          alt={course.courseName}
          className={`${heightClass} w-full object-cover transition duration-300 group-hover:scale-[1.02]`}
        />
        <div className="flex flex-col gap-2 p-4">
          <p className="text-lg font-semibold text-richblack-5">
            {course.courseName}
          </p>
          <p className="text-sm text-richblack-300">
            {course.instructor?.firstName} {course.instructor?.lastName}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-yellow-5">
              {avgReviewCount || 0}
            </span>
            <RatingStars Review_Count={avgReviewCount} />
            <span className="text-xs text-richblack-400">
              ({course.ratingAndReviews?.length ?? 0} Ratings)
            </span>
          </div>
          <p className="text-xl font-semibold text-richblack-5">
            Rs. {course.price}
          </p>
        </div>
      </div>
    </Link>
  )
}
