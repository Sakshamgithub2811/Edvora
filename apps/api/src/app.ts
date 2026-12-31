import os from "node:os"
import cookieParser from "cookie-parser"
import cors from "cors"
import express from "express"
import fileUpload from "express-fileupload"
import authRoutes from "./modules/auth/auth.routes.js"
import contactRoutes from "./modules/contact/contact.routes.js"
import courseRoutes from "./modules/course/course.routes.js"
import paymentRoutes from "./modules/payment/payment.routes.js"
import profileRoutes from "./modules/profile/profile.routes.js"

export function createApp() {
  const app = express()

  app.use(express.json())
  app.use(cookieParser())
  app.use(
    cors({
      origin: process.env.FRONTEND_URL ?? "http://localhost:3000",
      credentials: true,
    })
  )
  app.use(
    fileUpload({
      useTempFiles: true,
      tempFileDir: os.tmpdir(),
    })
  )

  app.use("/api/v1/auth", authRoutes)
  app.use("/api/v1/profile", profileRoutes)
  app.use("/api/v1/course", courseRoutes)
  app.use("/api/v1/payment", paymentRoutes)
  app.use("/api/v1/reach", contactRoutes)

  app.get("/", (_req, res) => {
    res.json({
      success: true,
      message: "Edvora API server is up and running ...",
    })
  })

  return app
}
