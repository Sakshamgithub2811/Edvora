"use client"

import { useEffect, useState, type ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { CTAButton } from "./CTAButton"

interface CodeBlocksProps {
  position: string
  badge?: string
  filename?: string
  heading: ReactNode
  subheading: string
  ctabtn1: { btnText: string; link: string; active: boolean }
  ctabtn2: { btnText: string; link: string; active: boolean }
  codeblock: string
  backgroundGradient: ReactNode
  codeColor: string
}

export function CodeBlocks({
  position,
  badge = "INTELLIGENT WORKSPACE",
  filename = "workspace.tsx",
  heading,
  subheading,
  ctabtn1,
  ctabtn2,
  codeblock,
  backgroundGradient,
  codeColor,
}: CodeBlocksProps) {
  const [displayedCode, setDisplayedCode] = useState("")

  useEffect(() => {
    let idx = 0
    const timer = setInterval(() => {
      idx = idx >= codeblock.length ? 0 : idx + 2
      setDisplayedCode(codeblock.slice(0, idx))
    }, 28)
    return () => clearInterval(timer)
  }, [codeblock])

  return (
    <div
      className={`my-16 flex flex-col items-center justify-between gap-10 lg:gap-14 ${position}`}
    >
      {/* Left */}
      <div className="flex w-full flex-col gap-5 lg:w-[48%]">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-richblack-700 bg-richblack-800/80 px-3 py-1 text-[11px] font-semibold tracking-wider text-caribbeangreen-100">
          <span className="h-1.5 w-1.5 rounded-full bg-caribbeangreen-100" />
          {badge}
        </span>
        {heading}
        <p className="text-base leading-relaxed text-richblack-300">
          {subheading}
        </p>
        <div className="mt-2 flex flex-wrap gap-4">
          <CTAButton active={ctabtn1.active} linkto={ctabtn1.link}>
            <div className="flex items-center gap-2">
              {ctabtn1.btnText}
              <ArrowRight className="h-4 w-4" />
            </div>
          </CTAButton>
          <CTAButton active={ctabtn2.active} linkto={ctabtn2.link}>
            {ctabtn2.btnText}
          </CTAButton>
        </div>
      </div>

      {/* Right Code Editor Window */}
      <div className="relative w-full overflow-hidden rounded-2xl border border-richblack-700/90 bg-richblack-800/75 shadow-2xl backdrop-blur-md lg:w-[500px]">
        {backgroundGradient}
        <div className="relative z-10 flex items-center justify-between border-b border-richblack-700/80 bg-richblack-900/70 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-pink-300/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-100/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-caribbeangreen-100/80" />
          </div>
          <span className="rounded-md bg-richblack-800 px-2.5 py-0.5 font-mono text-[11px] text-richblack-300">
            {filename}
          </span>
          <span className="w-8" />
        </div>

        <div className="relative z-10 flex flex-row py-4 text-[12px] leading-[20px] sm:text-sm sm:leading-6">
          <div className="flex w-[10%] select-none flex-col text-center font-mono text-richblack-500">
            {Array.from({ length: 10 }).map((_, idx) => (
              <p key={idx}>{idx + 1}</p>
            ))}
          </div>
          <pre
            className={`w-[90%] overflow-hidden whitespace-pre-wrap pr-4 font-mono ${codeColor}`}
          >
            <code>
              {displayedCode}
              <span className="animate-pulse text-yellow-50">|</span>
            </code>
          </pre>
        </div>
      </div>
    </div>
  )
}
