import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { toast } from "react-hot-toast"
import { safeGetItem, safeRemoveItem, safeSetItem } from "../storage"

export interface CartCourseItem {
  _id: string
  courseName: string
  courseDescription?: string
  price: number
  thumbnail: string
  instructor?: {
    firstName?: string
    lastName?: string
  }
  category?: {
    name?: string
  }
  ratingAndReviews?: unknown[]
}

export interface CartState {
  cart: CartCourseItem[]
  total: number
  totalItems: number
}

const initialState: CartState = {
  cart: safeGetItem<CartCourseItem[]>("cart", []),
  total: safeGetItem<number>("total", 0),
  totalItems: safeGetItem<number>("totalItems", 0),
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartCourseItem>) => {
      const course = action.payload
      const index = state.cart.findIndex((item) => item._id === course._id)

      if (index >= 0) {
        toast.error("Course already in cart")
        return
      }
      state.cart.push(course)
      state.totalItems++
      state.total += course.price
      safeSetItem("cart", state.cart)
      safeSetItem("total", state.total)
      safeSetItem("totalItems", state.totalItems)
      toast.success("Course added to cart")
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      const courseId = action.payload
      const index = state.cart.findIndex((item) => item._id === courseId)

      if (index >= 0) {
        state.totalItems--
        state.total -= state.cart[index].price
        state.cart.splice(index, 1)
        safeSetItem("cart", state.cart)
        safeSetItem("total", state.total)
        safeSetItem("totalItems", state.totalItems)
        toast.success("Course removed from cart")
      }
    },
    resetCart: (state) => {
      state.cart = []
      state.total = 0
      state.totalItems = 0
      safeRemoveItem("cart")
      safeRemoveItem("total")
      safeRemoveItem("totalItems")
    },
  },
})

export const { addToCart, removeFromCart, resetCart } = cartSlice.actions
export default cartSlice.reducer
