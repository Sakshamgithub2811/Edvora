"use client"

import { use, useEffect, useState } from "react"
import { Footer } from "@/components/common/Footer"
import { CourseCard, type CatalogCourse } from "@/components/core/Catalog/CourseCard"
import { apiConnector } from "@/services/apiConnector"
import { categories } from "@/services/apis"
import { getCatalogPageData } from "@/services/operations/catalogAPI"

interface CategoryRecord {
  _id: string
  name: string
  description?: string
}

interface CatalogPayload {
  data?: {
    selectedCategory?: {
      name: string
      description?: string
      courses?: CatalogCourse[]
    }
    differentCategory?: {
      name: string
      courses?: CatalogCourse[]
    }
    mostSellingCourses?: CatalogCourse[]
  }
}

export default function CatalogPage({
  params,
}: {
  params: Promise<{ catalogName: string }>
}) {
  const { catalogName } = use(params)
  const [activeTab, setActiveTab] = useState<1 | 2>(1)
  const [catalogData, setCatalogData] = useState<CatalogPayload | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    ;(async () => {
      setLoading(true)
      try {
        const res = await apiConnector<{ data?: CategoryRecord[] }>(
          "GET",
          categories.CATEGORIES_API
        )
        const matched = res.data?.data?.find(
          (c) => c.name.split(" ").join("-").toLowerCase() === catalogName
        )
        if (matched?._id) {
          const pageData = (await getCatalogPageData(
            matched._id
          )) as CatalogPayload | null
          if (active) setCatalogData(pageData)
        }
      } catch {
        // Handled cleanly in empty state
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [catalogName])

  const selected = catalogData?.data?.selectedCategory
  const different = catalogData?.data?.differentCategory
  const mostSelling = catalogData?.data?.mostSellingCourses ?? []

  return (
    <div>
      {/* Header */}
      <div className="bg-richblack-800 px-4">
        <div className="mx-auto flex min-h-[220px] max-w-maxContent flex-col justify-center gap-4">
          <p className="text-sm text-richblack-300">
            Home / Catalog /{" "}
            <span className="text-yellow-25">
              {selected?.name ?? catalogName}
            </span>
          </p>
          <h1 className="text-3xl font-semibold text-richblack-5">
            {selected?.name ?? catalogName}
          </h1>
          <p className="max-w-[870px] text-richblack-200">
            {selected?.description ??
              "Explore curated courses taught by experienced instructors."}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="grid min-h-[40vh] place-items-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-richblack-700 border-t-yellow-50" />
        </div>
      ) : (
        <>
          {/* Section 1 */}
          <div className="mx-auto w-full max-w-maxContent px-4 py-12">
            <h2 className="text-2xl font-semibold text-richblack-5">
              Courses to get you started
            </h2>
            <div className="my-4 flex border-b border-richblack-600 text-sm">
              <button
                type="button"
                onClick={() => setActiveTab(1)}
                className={`px-4 py-2 ${
                  activeTab === 1
                    ? "border-b-2 border-yellow-25 text-yellow-25"
                    : "text-richblack-50"
                }`}
              >
                Most Popular
              </button>
              <button
                type="button"
                onClick={() => setActiveTab(2)}
                className={`px-4 py-2 ${
                  activeTab === 2
                    ? "border-b-2 border-yellow-25 text-yellow-25"
                    : "text-richblack-50"
                }`}
              >
                New
              </button>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {(selected?.courses ?? []).map((course) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          </div>

          {/* Section 2 */}
          {different && (
            <div className="mx-auto w-full max-w-maxContent px-4 py-12">
              <h2 className="mb-6 text-2xl font-semibold text-richblack-5">
                Top courses in {different.name}
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {(different.courses ?? []).map((course) => (
                  <CourseCard key={course._id} course={course} />
                ))}
              </div>
            </div>
          )}

          {/* Section 3 */}
          {mostSelling.length > 0 && (
            <div className="mx-auto w-full max-w-maxContent px-4 py-12">
              <h2 className="mb-6 text-2xl font-semibold text-richblack-5">
                Frequently Bought
              </h2>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {mostSelling.slice(0, 4).map((course) => (
                  <CourseCard
                    key={course._id}
                    course={course}
                    heightClass="h-[320px]"
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}

      <Footer />
    </div>
  )
}
