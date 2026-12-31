import { toast } from "react-hot-toast"
import type { AppDispatch } from "@/store"
import { resetCart } from "@/store/slices/cartSlice"
import { setPaymentLoading } from "@/store/slices/courseSlice"
import type { UserProfile } from "@/store/slices/profileSlice"
import { apiConnector } from "../apiConnector"
import { studentEndpoints } from "../apis"

type NavigateFn = (path: string) => void

interface RazorpayHandlerResponse {
  razorpay_order_id: string
  razorpay_payment_id: string
  razorpay_signature: string
}

interface OrderResponse {
  success: boolean
  message: string
  data: {
    id: string
    currency: string
    amount: number
  }
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void
      on: (event: string, cb: (resp: unknown) => void) => void
    }
  }
}

function loadScript(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const script = document.createElement("script")
    script.src = src
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

export async function BuyCourse(
  token: string,
  courses: string[],
  userDetails: UserProfile,
  navigate: NavigateFn,
  dispatch: AppDispatch
): Promise<void> {
  const toastId = toast.loading("Loading...")
  try {
    const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js")

    if (!res || !window.Razorpay) {
      toast.error("Razorpay SDK failed to load. Check your Internet Connection.")
      return
    }

    const orderResponse = await apiConnector<OrderResponse>(
      "POST",
      studentEndpoints.COURSE_PAYMENT_API,
      { courses },
      { Authorization: `Bearer ${token}` }
    )

    if (!orderResponse.data.success) {
      throw new Error(orderResponse.data.message)
    }

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY ?? "",
      currency: orderResponse.data.data.currency,
      amount: `${orderResponse.data.data.amount}`,
      order_id: orderResponse.data.data.id,
      name: "Edvora",
      description: "Thank you for Purchasing the Course.",
      prefill: {
        name: `${userDetails.firstName} ${userDetails.lastName}`,
        email: userDetails.email,
      },
      handler: function (response: RazorpayHandlerResponse) {
        void sendPaymentSuccessEmail(
          response,
          orderResponse.data.data.amount,
          token
        )
        void verifyPayment({ ...response, courses }, token, navigate, dispatch)
      },
    }

    const paymentObject = new window.Razorpay(options)
    paymentObject.open()
    paymentObject.on("payment.failed", () => {
      toast.error("Oops! Payment Failed.")
    })
  } catch {
    toast.error("Could Not make Payment.")
  } finally {
    toast.dismiss(toastId)
  }
}

async function verifyPayment(
  bodyData: RazorpayHandlerResponse & { courses: string[] },
  token: string,
  navigate: NavigateFn,
  dispatch: AppDispatch
): Promise<void> {
  const toastId = toast.loading("Verifying Payment...")
  dispatch(setPaymentLoading(true))
  try {
    const response = await apiConnector<{ success: boolean; message: string }>(
      "POST",
      studentEndpoints.COURSE_VERIFY_API,
      bodyData,
      { Authorization: `Bearer ${token}` }
    )

    if (!response.data.success) {
      throw new Error(response.data.message)
    }

    toast.success("Payment Successful. You are Added to the course")
    navigate("/dashboard/enrolled-courses")
    dispatch(resetCart())
  } catch {
    toast.error("Could Not Verify Payment.")
  } finally {
    toast.dismiss(toastId)
    dispatch(setPaymentLoading(false))
  }
}

async function sendPaymentSuccessEmail(
  response: RazorpayHandlerResponse,
  amount: number,
  token: string
): Promise<void> {
  try {
    await apiConnector(
      "POST",
      studentEndpoints.SEND_PAYMENT_SUCCESS_EMAIL_API,
      {
        orderId: response.razorpay_order_id,
        paymentId: response.razorpay_payment_id,
        amount,
      },
      { Authorization: `Bearer ${token}` }
    )
  } catch {
    // Non-blocking email notification failure
  }
}
