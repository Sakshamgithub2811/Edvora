"use client"

import { useEffect, useState } from "react"
import { Contrast } from "lucide-react"

type Theme = "dark" | "light"

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark")

  useEffect(() => {
    const saved = window.localStorage.getItem("edvora-theme") as Theme | null
    const initial: Theme = saved === "light" ? "light" : "dark"
    setTheme(initial)
    document.documentElement.setAttribute("data-theme", initial)
  }, [])

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark"
    setTheme(next)
    document.documentElement.setAttribute("data-theme", next)
    window.localStorage.setItem("edvora-theme", next)
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
      aria-label="Toggle theme"
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-richblack-800/70 text-richblack-100 transition hover:border-yellow-50/50 hover:text-yellow-50"
    >
      <Contrast className="h-4 w-4" />
    </button>
  )
}
