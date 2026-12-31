import { Router } from "express"
import { contactUsController } from "./contact.controller.js"

const router = Router()
router.post("/contact", contactUsController)

export default router
