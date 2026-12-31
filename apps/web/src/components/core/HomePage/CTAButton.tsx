import Link from "next/link"
import type { ReactNode } from "react"

interface CTAButtonProps {
  children: ReactNode
  active?: boolean
  linkto: string
}

export function CTAButton({ children, active = false, linkto }: CTAButtonProps) {
  return (
    <Link href={linkto}>
      <div
        className={`rounded-md px-6 py-3 text-center text-[13px] font-bold shadow-[2px_2px_0px_0px_rgba(255,255,255,0.18)] transition-all duration-200 hover:scale-95 hover:shadow-none sm:text-[16px] ${
          active ? "bg-yellow-50 text-black" : "bg-richblack-800 text-richblack-5"
        }`}
      >
        {children}
      </div>
    </Link>
  )
}
