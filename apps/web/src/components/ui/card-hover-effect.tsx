"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"

export interface HoverCardItem {
  title: string
  description: string
  badge?: string
  footerLeft?: string
  footerRight?: string
}

export function HoverEffect({
  items,
  className,
  activeIndex,
  onSelect,
}: {
  items: HoverCardItem[]
  className?: string
  activeIndex?: number
  onSelect?: (index: number) => void
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 py-6 md:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {items.map((item, idx) => {
        const isActive = activeIndex === idx
        return (
          <div
            key={item.title}
            onClick={() => onSelect?.(idx)}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="group relative block h-full w-full cursor-pointer p-2"
          >
            <AnimatePresence>
              {hoveredIndex === idx && (
                <motion.span
                  className="absolute inset-0 block h-full w-full rounded-2xl bg-richblack-700/70"
                  layoutId="hoverBackground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: 0.15 } }}
                  exit={{ opacity: 0, transition: { duration: 0.15, delay: 0.1 } }}
                />
              )}
            </AnimatePresence>
            <div
              className={cn(
                "relative z-20 flex h-[280px] w-full flex-col justify-between overflow-hidden rounded-xl border p-6 transition-all duration-200",
                isActive
                  ? "border-yellow-50 bg-white text-richblack-800 shadow-[12px_12px_0_0_#FFD60A]"
                  : "border-richblack-700 bg-richblack-800 text-richblack-25 group-hover:border-richblack-500"
              )}
            >
              <div>
                <h3
                  className={cn(
                    "text-xl font-semibold",
                    isActive ? "text-richblack-900" : "text-richblack-25"
                  )}
                >
                  {item.title}
                </h3>
                <p
                  className={cn(
                    "mt-3 text-sm leading-relaxed",
                    isActive ? "text-richblack-600" : "text-richblack-300"
                  )}
                >
                  {item.description}
                </p>
              </div>
              {(item.footerLeft || item.footerRight) && (
                <div
                  className={cn(
                    "flex items-center justify-between border-t pt-3 text-sm font-medium",
                    isActive
                      ? "border-richblack-100 text-richblue-300"
                      : "border-richblack-700 text-richblack-300"
                  )}
                >
                  <span>{item.footerLeft}</span>
                  <span>{item.footerRight}</span>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
