"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Toaster } from "react-hot-toast"
import { Provider } from "react-redux"
import { getUserDetails } from "@/services/operations/profileAPI"
import { store, useAppDispatch } from "@/store"
import { setToken } from "@/store/slices/authSlice"
import { safeGetItem } from "@/store/storage"

function AuthHydrator({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch()
  const router = useRouter()

  useEffect(() => {
    const token = safeGetItem<string | null>("token", null)
    if (token) {
      dispatch(setToken(token))
      dispatch(getUserDetails(token, router.push))
    }
  }, [dispatch, router])

  return <>{children}</>
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthHydrator>{children}</AuthHydrator>
      <Toaster />
    </Provider>
  )
}
