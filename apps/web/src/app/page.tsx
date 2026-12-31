import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Footer } from "@/components/common/Footer"
import { CodeBlocks } from "@/components/core/HomePage/CodeBlocks"
import { CTAButton } from "@/components/core/HomePage/CTAButton"
import { ExploreMore } from "@/components/core/HomePage/ExploreMore"
import { HighlightText } from "@/components/core/HomePage/HighlightText"
import { InstructorSection } from "@/components/core/HomePage/InstructorSection"
import { TimelineSection } from "@/components/core/HomePage/TimelineSection"
import { BackgroundGradient } from "@/components/ui/background-gradient"
import { Spotlight } from "@/components/ui/spotlight"

export default function HomePage() {
  return (
    <div className="relative overflow-x-clip bg-richblack-900 text-richblack-5">
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="#FFD60A"
      />

      {/* Section 1: Responsive Above-the-Fold Hero + Video Workspace */}
      <section className="relative mx-auto flex w-11/12 max-w-maxContent flex-col items-center justify-between gap-3.5 pb-10 pt-3 text-white sm:gap-4 sm:pt-5">
        {/* Top Pill */}
        <Link href="/signup" className="relative z-10">
          <div className="group inline-flex items-center gap-2 rounded-full border border-richblack-700 bg-richblack-800/80 px-4 py-1 text-xs font-medium text-richblack-100 backdrop-blur-md transition hover:border-yellow-50/50 hover:text-yellow-50">
            <Sparkles className="h-3.5 w-3.5 text-yellow-50" />
            <span>Become an Instructor</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </Link>

        {/* Hero Heading */}
        <h1 className="relative z-10 max-w-4xl text-center text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Empower Your Future with
          <HighlightText text="Coding Skills" />
        </h1>

        <p className="relative z-10 max-w-2xl text-center text-sm leading-relaxed text-richblack-300 sm:text-base">
          Learn at your own pace with structured full-stack courses, hands-on
          projects, progress tracking, and guidance from industry instructors.
        </p>

        <div className="relative z-10 mt-0.5 flex flex-wrap justify-center gap-4">
          <CTAButton active linkto="/signup">
            Learn More
          </CTAButton>
          <CTAButton linkto="/catalog/web-development">Explore Catalog</CTAButton>
        </div>

        {/* Responsive Uncropped 16:9 Hero Video Frame */}
        <BackgroundGradient
          containerClassName="my-1 w-full max-w-[500px]"
          className="overflow-hidden rounded-2xl border border-richblack-700/80 bg-richblack-900"
        >
          <div className="flex items-center justify-between border-b border-richblack-800 bg-richblack-900/90 px-4 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-pink-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-100/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-caribbeangreen-100/80" />
            </div>
            <span className="rounded-md bg-richblack-800 px-3 py-0.5 text-[11px] text-richblack-300">
              edvora.dev / workspace
            </span>
            <span className="w-8" />
          </div>
          <video
            className="aspect-video w-full object-cover"
            muted
            loop
            autoPlay
            playsInline
          >
            <source src="/assets/banner.mp4" type="video/mp4" />
          </video>
        </BackgroundGradient>

        {/* Code Section 1 */}
        <CodeBlocks
          position="lg:flex-row"
          badge="INTELLIGENT WORKSPACE"
          filename="edvora.html"
          heading={
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Unlock your
              <HighlightText text="coding potential" /> with our online courses.
            </h2>
          }
          subheading="Our courses are designed and taught by industry experts who have years of experience in engineering and love sharing practical knowledge."
          ctabtn1={{ btnText: "Try it Yourself", link: "/signup", active: true }}
          ctabtn2={{ btnText: "Learn More", link: "/about", active: false }}
          codeColor="text-yellow-25"
          codeblock={`<!DOCTYPE html>\n<html lang="en">\n<head>\n  <title>Edvora</title>\n</head>\n<body>\n  <h1><a href="/">Welcome to Edvora</a></h1>\n  <nav><a href="/catalog">Catalog</a></nav>\n</body>\n</html>`}
          backgroundGradient={<div className="codeblock1 absolute" />}
        />

        {/* Code Section 2 */}
        <CodeBlocks
          position="lg:flex-row-reverse"
          badge="HANDS-ON LEARNING"
          filename="App.tsx"
          heading={
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Start
              <HighlightText text="coding in seconds" />
            </h2>
          }
          subheading="Go ahead, give it a try. Our hands-on learning environment means you'll be writing real code from your very first lesson."
          ctabtn1={{ btnText: "Continue Lesson", link: "/signup", active: true }}
          ctabtn2={{ btnText: "Browse Courses", link: "/catalog/web-development", active: false }}
          codeColor="text-caribbeangreen-50"
          codeblock={`import React from "react";\nimport { CTAButton } from "./Button";\n\nexport default function App() {\n  return (\n    <main>Build with Edvora</main>\n  );\n}`}
          backgroundGradient={<div className="codeblock2 absolute" />}
        />

        <ExploreMore />
      </section>

      {/* Section 2: Modern Dark Stats & Timeline */}
      <section className="border-t border-richblack-800 bg-richblack-900/95 py-20">
        <div className="mx-auto flex w-11/12 max-w-maxContent flex-col gap-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:w-[50%]">
              Get the skills you need for a
              <HighlightText text="job that is in demand." />
            </h2>
            <div className="flex flex-col items-start gap-4 lg:w-[42%]">
              <p className="text-base text-richblack-300">
                Modern software engineering demands real projects and structured
                mastery. Edvora gives you a clear path from fundamentals to
                production.
              </p>
              <CTAButton active linkto="/signup">
                Start Learning Free
              </CTAButton>
            </div>
          </div>

          <TimelineSection />
        </div>
      </section>

      {/* Section 3: Instructor Bento CTA */}
      <section className="mx-auto mb-20 w-11/12 max-w-maxContent">
        <InstructorSection />
      </section>

      <Footer />
    </div>
  )
}
