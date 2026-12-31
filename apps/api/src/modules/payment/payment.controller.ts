import type { Response } from "express"
import type { AuthenticatedRequest } from "../../middleware/auth.js"
import { ServiceError } from "../auth/auth.service.js"
import {
  capturePaymentService,
  sendPaymentSuccessEmailService,
  verifyPaymentService,
} from "./payment.service.js"

function handleError(res: Response, error: unknown, fallback: string) {
  if (error instanceof ServiceError) {
    res.status(error.statusCode).json({ success: false, message: error.message })
    return
  }
  console.error(fallback, error)
  res.status(500).json({ success: false, message: fallback })
}

export async function capturePayment(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    const { courses = [] } = req.body as { courses?: string[] }
    if (!userId) {
      res.status(401).json({ success: false, message: "Unauthorized" })
      return
    }
    const data = await capturePaymentService(courses, userId)
    res.json({ success: true, data })
  } catch (error) {
    handleError(res, error, "Could not initiate order")
  }
}

export async function verifyPayment(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      courses = [],
    } = req.body as {
      razorpay_order_id?: string
      razorpay_payment_id?: string
      razorpay_signature?: string
      courses?: string[]
    }
    if (
      !userId ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature ||
      !courses.length
    ) {
      res.status(400).json({ success: false, message: "Payment Failed" })
      return
    }
    await verifyPaymentService({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      courses,
      userId,
    })
    res.status(200).json({ success: true, message: "Payment Verified" })
  } catch (error) {
    handleError(res, error, "Payment verification failed")
  }
}

export async function sendPaymentSuccessEmail(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    const userId = req.user?.id
    const { orderId, paymentId, amount } = req.body as {
      orderId?: string
      paymentId?: string
      amount?: number
    }
    if (!userId || !orderId || !paymentId || !amount) {
      res.status(400).json({ success: false, message: "Please provide all the details" })
      return
    }
    await sendPaymentSuccessEmailService(userId, orderId, paymentId, amount)
    res.status(200).json({ success: true, message: "Payment email sent" })
  } catch (error) {
    handleError(res, error, "Could not send email")
  }
}
