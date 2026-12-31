"use client"

import { useRouter } from "next/navigation"
import { Trash2 } from "lucide-react"
import { IconBtn } from "@/components/common/IconBtn"
import { RatingStars } from "@/components/common/RatingStars"
import { BuyCourse } from "@/services/operations/studentFeaturesAPI"
import { useAppDispatch, useAppSelector } from "@/store"
import { removeFromCart } from "@/store/slices/cartSlice"

export default function CartPage() {
  const { cart, total, totalItems } = useAppSelector((state) => state.cart)
  const { token } = useAppSelector((state) => state.auth)
  const { user } = useAppSelector((state) => state.profile)
  const { paymentLoading } = useAppSelector((state) => state.course)
  const dispatch = useAppDispatch()
  const router = useRouter()

  if (paymentLoading) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-richblack-700 border-t-yellow-50" />
      </div>
    )
  }

  const handleBuy = () => {
    if (!token || !user) return
    const courses = cart.map((c) => c._id)
    void BuyCourse(token, courses, user, router.push, dispatch)
  }

  return (
    <div>
      <h1 className="mb-10 text-3xl font-medium text-richblack-5">Cart</h1>
      <p className="border-b border-richblack-400 pb-2 font-semibold text-richblack-400">
        {totalItems} Courses in Cart
      </p>

      {total > 0 ? (
        <div className="mt-8 flex flex-col-reverse items-start gap-8 lg:flex-row">
          <div className="flex flex-1 flex-col divide-y divide-richblack-700">
            {cart.map((course) => (
              <div
                key={course._id}
                className="flex flex-wrap items-start justify-between gap-6 py-6"
              >
                <div className="flex flex-1 flex-col gap-4 sm:flex-row">
                  <img
                    src={course.thumbnail}
                    alt={course.courseName}
                    className="h-[130px] w-[200px] rounded-lg object-cover"
                  />
                  <div className="space-y-1">
                    <p className="text-lg font-medium text-richblack-5">
                      {course.courseName}
                    </p>
                    <p className="text-sm text-richblack-300">
                      {course.category?.name}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-5">4.5</span>
                      <RatingStars Review_Count={4.5} />
                      <span className="text-xs text-richblack-400">
                        {course.ratingAndReviews?.length ?? 0} Ratings
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <button
                    type="button"
                    onClick={() => dispatch(removeFromCart(course._id))}
                    className="flex items-center gap-1 rounded-md border border-richblack-600 bg-richblack-700 px-3 py-2 text-sm text-pink-200"
                  >
                    <Trash2 className="h-4 w-4" /> Remove
                  </button>
                  <p className="text-2xl font-medium text-yellow-100">
                    ₹ {course.price}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full min-w-[280px] rounded-lg border border-richblack-700 bg-richblack-800 p-6 lg:w-auto">
            <p className="mb-1 text-sm font-medium text-richblack-300">Total:</p>
            <p className="mb-6 text-3xl font-medium text-yellow-100">
              ₹ {total}
            </p>
            <IconBtn
              text="Buy Now"
              onclick={handleBuy}
              customClasses="w-full justify-center"
            />
          </div>
        </div>
      ) : (
        <p className="mt-14 text-center text-2xl text-richblack-100">
          Your cart is empty
        </p>
      )}
    </div>
  )
}
