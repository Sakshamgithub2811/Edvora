import { Router } from "express"
import { auth } from "../../middleware/auth.js"
import {
  changePassword,
  login,
  resetPassword,
  resetPasswordToken,
  sendotp,
  signup,
} from "./auth.controller.js"

const router = Router()

router.post("/login", login)
router.post("/signup", signup)
router.post("/sendotp", sendotp)
router.post("/changepassword", auth, changePassword)
router.post("/reset-password-token", resetPasswordToken)
router.post("/reset-password", resetPassword)

export default router
