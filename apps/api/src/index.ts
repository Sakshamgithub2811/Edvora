import "dotenv/config"
import { createApp } from "./app.js"
import { cloudinaryConnect } from "./config/cloudinary.js"
import { prisma } from "./config/prisma.js"

const PORT = Number(process.env.PORT ?? 4000)

async function bootstrap() {
  await prisma.$connect()
  console.log("PostgreSQL connected via Prisma")

  cloudinaryConnect()

  const app = createApp()
  app.listen(PORT, () => {
    console.log(`Edvora API listening at http://localhost:${PORT}`)
  })
}

bootstrap().catch((error) => {
  console.error("Failed to start Edvora API:", error)
  process.exit(1)
})
