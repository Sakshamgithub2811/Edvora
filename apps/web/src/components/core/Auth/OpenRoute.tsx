"use client"

import { useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { useAppSelector } from "@/store"

export function OpenRoute({ children }: { children: ReactNode }) {
  const { token } = useAppSelector((state) => state.auth)
  const router = useRouter()

  useEffect(() => {
    if (token !== null) {
      router.replace("/dashboard/my-profile")
    }
  }, [token, router])

  if (token !== null) return null
  return <>{children}</>
}
