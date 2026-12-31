import type { NextFunction, Request, Response } from "express"
import jwt from "jsonwebtoken"
import { ACCOUNT_TYPE, type AccountType } from "@edvora/shared"

export interface JwtUserPayload {
  id: string
  email: string
  accountType: AccountType
}

export interface AuthenticatedRequest extends Request {
  user?: JwtUserPayload
}

export function auth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  try {
    const token =
      req.cookies?.token ||
      req.body?.token ||
      req.header("Authorization")?.replace("Bearer ", "")

    if (!token) {
      res.status(401).json({ success: false, message: "Token is missing" })
      return
    }

    const secret = process.env.JWT_SECRET ?? "dev-secret"
    const decoded = jwt.verify(token, secret) as JwtUserPayload
    req.user = decoded
    next()
  } catch {
    res.status(401).json({ success: false, message: "Token is invalid" })
  }
}

function requireRole(role: AccountType, message: string) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (req.user?.accountType !== role) {
      res.status(403).json({ success: false, message })
      return
    }
    next()
  }
}

export const isStudent = requireRole(
  ACCOUNT_TYPE.STUDENT,
  "This is a protected route for Students only"
)
export const isInstructor = requireRole(
  ACCOUNT_TYPE.INSTRUCTOR,
  "This is a protected route for Instructors only"
)
export const isAdmin = requireRole(
  ACCOUNT_TYPE.ADMIN,
  "This is a protected route for Admins only"
)
