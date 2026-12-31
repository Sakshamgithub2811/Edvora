import "dotenv/config"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

const DEFAULT_CATEGORIES = [
  {
    name: "Web Development",
    description: "Full-stack web engineering with React, Next.js, and Node.js",
  },
  {
    name: "AI & Machine Learning",
    description: "Build intelligent apps with LLMs, Python, and ML",
  },
  {
    name: "Data Science",
    description: "Data analysis, visualization, and statistical modeling",
  },
  {
    name: "Cloud Computing",
    description: "Cloud architecture, DevOps, Docker, and Kubernetes",
  },
]

async function main() {
  for (const cat of DEFAULT_CATEGORIES) {
    await prisma.category.upsert({
      where: { name: cat.name },
      update: {},
      create: cat,
    })
  }
  console.log(`Seeded ${DEFAULT_CATEGORIES.length} categories`)
}

main()
  .catch((err) => {
    console.error("Seed error:", err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
