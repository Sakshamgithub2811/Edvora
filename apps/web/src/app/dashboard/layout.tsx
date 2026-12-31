"use client"

import type { ReactNode } from "react"
import { PrivateRoute } from "@/components/core/Auth/PrivateRoute"
import { Sidebar } from "@/components/core/Dashboard/Sidebar"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <PrivateRoute>
      <div className="relative flex min-h-[calc(100vh-3.5rem)]">
        <Sidebar />
        <div className="h-[calc(100vh-3.5rem)] flex-1 overflow-auto">
          <div className="mx-auto w-11/12 max-w-[1000px] py-10">{children}</div>
        </div>
      </div>
    </PrivateRoute>
  )
}
