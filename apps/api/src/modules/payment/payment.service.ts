import crypto from "node:crypto"
import { prisma } from "../../config/prisma.js"
import { razorpayInstance } from "../../config/razorpay.js"
import {
  courseEnrollmentEmail,
  paymentSuccessEmail,
} from "../../mail/templates/index.js"
import { mailSender } from "../../utils/mailSender.js"
import { ServiceError } from "../auth/auth.service.js"

export async function capturePaymentService(
  courseIds: string[],
  userId: string
) {
  if (!courseIds.length) {
    throw new ServiceError(400, "Please Provide Course ID")
  }
  if (!razorpayInstance) {
    throw new ServiceError(500, "Razorpay is not configured")
  }

  let totalAmount = 0
  for (const courseId of courseIds) {
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: { studentsEnrolled: { where: { id: userId }, select: { id: true } } },
    })
    if (!course) {
      throw new ServiceError(404, "Could not find the Course")
    }
    if (course.studentsEnrolled.length > 0) {
      throw new ServiceError(400, "Student is already Enrolled")
    }
    totalAmount += course.price
  }

  const order = await razorpayInstance.orders.create({
    amount: totalAmount * 100,
    currency: "INR",
    receipt: `rcpt_${Date.now()}`,
  })

  return order
}

export async function verifyPaymentService(input: {
  razorpay_order_id: string
  razorpay_payment_id: string
  razorpay_signature: string
  courses: string[]
  userId: string
}) {
  const secret = process.env.RAZORPAY_SECRET ?? ""
  const body = `${input.razorpay_order_id}|${input.razorpay_payment_id}`
  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex")

  if (expectedSignature !== input.razorpay_signature) {
    throw new ServiceError(400, "Payment Verification Failed")
  }

  const student = await prisma.user.findUnique({ where: { id: input.userId } })
  if (!student) throw new ServiceError(404, "User not found")

  for (const courseId of input.courses) {
    const course = await prisma.course.update({
      where: { id: courseId },
      data: {
        studentsEnrolled: { connect: { id: input.userId } },
      },
    })

    await prisma.courseProgress.upsert({
      where: { courseId_userId: { courseId, userId: input.userId } },
      update: {},
      create: { courseId, userId: input.userId },
    })

    await mailSender(
      student.email,
      `Successfully Enrolled into ${course.courseName}`,
      courseEnrollmentEmail(course.courseName, `${student.firstName} ${student.lastName}`)
    )
  }
}

export async function sendPaymentSuccessEmailService(
  userId: string,
  orderId: string,
  paymentId: string,
  amount: number
) {
  const student = await prisma.user.findUnique({ where: { id: userId } })
  if (!student) throw new ServiceError(404, "User not found")

  await mailSender(
    student.email,
    "Payment Received",
    paymentSuccessEmail(
      `${student.firstName} ${student.lastName}`,
      amount / 100,
      orderId,
      paymentId
    )
  )
}
