import type { AccountType, CourseStatus } from "./constants.js"

export interface ApiResponse<T = unknown> {
  success: boolean
  message: string
  data?: T
}

export interface PublicUser {
  id: string
  firstName: string
  lastName: string
  email: string
  accountType: AccountType
  image: string
}

export interface CourseSummary {
  id: string
  courseName: string
  courseDescription: string
  price: number
  thumbnail: string
  status: CourseStatus
}