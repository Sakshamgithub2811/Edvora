"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  Settings,
  ShoppingCart,
  User,
} from "lucide-react"
import {
  ConfirmationModal,
  type ConfirmationModalData,
} from "@/components/common/ConfirmationModal"
import { sidebarLinks, type SidebarLinkItem } from "@/data/dashboard-links"
import { logout } from "@/services/operations/authAPI"
import { useAppDispatch, useAppSelector } from "@/store"

const iconMap: Record<SidebarLinkItem["icon"], React.ComponentType<{ className?: string }>> = {
  account: User,
  dashboard: LayoutDashboard,
  courses: BookOpen,
  add: PlusCircle,
  enrolled: GraduationCap,
  cart: ShoppingCart,
}

export function Sidebar() {
  const { user, loading: profileLoading } = useAppSelector(
    (state) => state.profile
  )
  const { loading: authLoading } = useAppSelector((state) => state.auth)
  const pathname = usePathname()
  const router = useRouter()
  const dispatch = useAppDispatch()
  const [modalData, setModalData] = useState<ConfirmationModalData | null>(null)

  if (profileLoading || authLoading) {
    return (
      <div className="grid h-[calc(100vh-3.5rem)] min-w-[220px] items-center border-r border-richblack-700 bg-richblack-800">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-richblack-700 border-t-yellow-50" />
      </div>
    )
  }

  return (
    <>
      <aside className="flex h-[calc(100vh-3.5rem)] min-w-[220px] flex-col border-r border-richblack-700 bg-richblack-800 py-8">
        <div className="flex flex-col">
          {sidebarLinks.map((link) => {
            if (link.type && user?.accountType !== link.type) return null
            const Icon = iconMap[link.icon]
            const active = pathname === link.path
            return (
              <Link
                key={link.id}
                href={link.path}
                className={`relative flex items-center gap-x-3 px-6 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-yellow-800 text-yellow-50"
                    : "text-richblack-300 hover:bg-richblack-700/60 hover:text-richblack-5"
                }`}
              >
                <span
                  className={`absolute left-0 top-0 h-full w-[0.15rem] bg-yellow-50 ${
                    active ? "opacity-100" : "opacity-0"
                  }`}
                />
                <Icon className="h-4 w-4" />
                <span>{link.name}</span>
              </Link>
            )
          })}
        </div>

        <div className="mx-auto my-6 h-[1px] w-10/12 bg-richblack-700" />

        <div className="flex flex-col">
          <Link
            href="/dashboard/settings"
            className={`relative flex items-center gap-x-3 px-6 py-2.5 text-sm font-medium transition-all ${
              pathname === "/dashboard/settings"
                ? "bg-yellow-800 text-yellow-50"
                : "text-richblack-300 hover:bg-richblack-700/60 hover:text-richblack-5"
            }`}
          >
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </Link>
          <button
            type="button"
            onClick={() =>
              setModalData({
                text1: "Are you sure?",
                text2: "You will be logged out of your account.",
                btn1Text: "Logout",
                btn2Text: "Cancel",
                btn1Handler: () => dispatch(logout(router.push)),
                btn2Handler: () => setModalData(null),
              })
            }
            className="flex items-center gap-x-3 px-6 py-2.5 text-sm font-medium text-richblack-300 transition-all hover:bg-richblack-700/60 hover:text-richblack-5"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
      {modalData && <ConfirmationModal modalData={modalData} />}
    </>
  )
}
