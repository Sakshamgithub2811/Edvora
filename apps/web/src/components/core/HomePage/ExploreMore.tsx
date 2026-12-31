"use client"

import { useState } from "react"
import { HoverEffect } from "@/components/ui/card-hover-effect"
import { HomePageExplore } from "@/data/homepage-explore"
import { HighlightText } from "./HighlightText"

const tabsName = HomePageExplore.map((tab) => tab.tag)

export function ExploreMore() {
  const [currentTab, setCurrentTab] = useState(tabsName[0])
  const [activeIndex, setActiveIndex] = useState(0)

  const currentCourses =
    HomePageExplore.find((tab) => tab.tag === currentTab)?.courses ?? []

  const items = currentCourses.map((course) => ({
    title: course.heading,
    description: course.description,
    footerLeft: course.level,
    footerRight: `${course.lessionNumber} Lessons`,
  }))

  return (
    <div className="w-full">
      <div className="my-10 text-center text-4xl font-semibold">
        Unlock the
        <HighlightText text="Power of Code" />
        <p className="mt-1 text-center text-lg font-semibold text-richblack-300">
          Learn to Build Anything You Can Imagine
        </p>
      </div>

      {/* Tabs */}
      <div className="mx-auto -mt-4 mb-6 hidden w-max gap-3 rounded-full border border-richblack-700 bg-richblack-800 p-1.5 shadow-md lg:flex">
        {tabsName.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => {
              setCurrentTab(tab)
              setActiveIndex(0)
            }}
            className={`cursor-pointer rounded-full px-6 py-2 text-[15px] font-medium transition-all duration-200 ${
              currentTab === tab
                ? "bg-richblack-900 text-richblack-5"
                : "text-richblack-200 hover:bg-richblack-900/60 hover:text-richblack-5"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <HoverEffect
        items={items}
        activeIndex={activeIndex}
        onSelect={setActiveIndex}
      />
    </div>
  )
}
