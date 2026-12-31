"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronDown, LayoutDashboard, LogOut } from "lucide-react"
import { useOnClickOutside } from "@/hooks/useOnClickOutside"
import { logout } from "@/services/operations/authAPI"
import { useAppDispatch, useAppSelector } from "@/store"

export function ProfileDropdown() {
  const { user } = useAppSelector((state) => state.profile)
  const dispatch = useAppDispatch()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useOnClickOutside(ref, () => setOpen(false))

  if (!user) return null

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-x-1.5 rounded-full p-0.5 focus:outline-none"
      >
        <img
          src={user.image}
          alt={`profile-${user.firstName}`}
          className="aspect-square w-[32px] rounded-full border border-richblack-700 object-cover"
        />
        <ChevronDown className="h-4 w-4 text-richblack-100" />
      </button>

      {open && (
        <div className="absolute right-0 top-[125%] z-[1000] min-w-[160px] divide-y divide-richblack-700 overflow-hidden rounded-lg border border-richblack-700 bg-richblack-800 shadow-xl">
          <Link
            href="/dashboard/my-profile"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-x-2 px-3.5 py-2.5 text-sm text-richblack-100 transition hover:bg-richblack-700 hover:text-richblack-5"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>
          <button
            type="button"
            onClick={() => {
              dispatch(logout(router.push))
              setOpen(false)
            }}
            className="flex w-full items-center gap-x-2 px-3.5 py-2.5 text-sm text-richblack-100 transition hover:bg-richblack-700 hover:text-richblack-5"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      )}
    </div>
  )
}
