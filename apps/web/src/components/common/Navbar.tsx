"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ACCOUNT_TYPE } from "@edvora/shared"
import { ChevronDown, Menu, ShoppingCart, X } from "lucide-react"
import { NavbarLinks } from "@/data/navbar-links"
import { apiConnector } from "@/services/apiConnector"
import { categories } from "@/services/apis"
import { useAppSelector } from "@/store"
import { ProfileDropdown } from "./ProfileDropdown"
import { ThemeToggle } from "./ThemeToggle"

interface CategoryItem {
  _id: string
  name: string
  courses?: unknown[]
}

export function Navbar() {
  const { token } = useAppSelector((state) => state.auth)
  const { user } = useAppSelector((state) => state.profile)
  const { totalItems } = useAppSelector((state) => state.cart)
  const pathname = usePathname()

  const [subLinks, setSubLinks] = useState<CategoryItem[]>([])
  const [loading, setLoading] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    let active = true
    ;(async () => {
      setLoading(true)
      try {
        const res = await apiConnector<{ data?: CategoryItem[] }>(
          "GET",
          categories.CATEGORIES_API
        )
        if (active && Array.isArray(res.data?.data)) {
          setSubLinks(res.data.data)
        }
      } catch {
        // Backend may not be running yet during frontend-only dev
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [])

  const isHome = pathname === "/"

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-2.5 sm:px-6">
      <div
        className={`mx-auto flex h-14 max-w-maxContent items-center justify-between rounded-2xl border px-4 backdrop-blur-xl transition-all duration-200 sm:px-6 ${
          scrolled
            ? "border-white/15 bg-richblack-900/75 shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
            : isHome
              ? "border-white/10 bg-richblack-900/45 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
              : "border-white/10 bg-richblack-800/65 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
        }`}
      >
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/edvora-logo.png"
            alt="Edvora"
            width={34}
            height={34}
            className="h-8 w-8 rounded-lg bg-white object-contain p-0.5 shadow-sm"
          />
          <span className="text-xl font-bold tracking-tight text-richblack-5">
            Edvora
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-x-6 text-richblack-25">
            {NavbarLinks.map((link) => (
              <li key={link.title}>
                {link.title === "Catalog" ? (
                  <div
                    className={`group relative flex cursor-pointer items-center gap-1 ${
                      pathname?.startsWith("/catalog")
                        ? "text-yellow-25"
                        : "text-richblack-25"
                    }`}
                  >
                    <span>{link.title}</span>
                    <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                    <div className="invisible absolute left-1/2 top-full z-[1000] mt-3 w-[240px] -translate-x-1/2 rounded-xl border border-white/15 bg-richblack-900/90 p-3 text-richblack-5 opacity-0 shadow-2xl backdrop-blur-xl transition-all duration-150 group-hover:visible group-hover:opacity-100">
                      <div className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-white/15 bg-richblack-900/90" />
                      {loading ? (
                        <p className="py-2 text-center text-sm text-richblack-300">
                          Loading...
                        </p>
                      ) : subLinks.length > 0 ? (
                        <div className="relative z-10 flex flex-col gap-1">
                          {subLinks.map((subLink) => (
                            <Link
                              key={subLink._id}
                              href={`/catalog/${subLink.name
                                .split(" ")
                                .join("-")
                                .toLowerCase()}`}
                              className="rounded-lg px-3 py-2 text-sm font-medium text-richblack-100 transition hover:bg-white/10 hover:text-yellow-50"
                            >
                              {subLink.name}
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <p className="py-2 text-center text-sm text-richblack-300">
                          No Courses Found
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={link.path ?? "/"}
                    className={`transition hover:text-yellow-50 ${
                      pathname === link.path ? "text-yellow-25" : "text-richblack-25"
                    }`}
                  >
                    {link.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-x-3 md:flex">
          <ThemeToggle />
          {user && user.accountType !== ACCOUNT_TYPE.INSTRUCTOR && (
            <Link href="/dashboard/cart" className="relative">
              <ShoppingCart className="h-6 w-6 text-richblack-100 transition hover:text-yellow-50" />
              {totalItems > 0 && (
                <span className="absolute -bottom-2 -right-2 grid h-5 w-5 place-items-center rounded-full bg-richblack-600 text-xs font-bold text-yellow-100">
                  {totalItems}
                </span>
              )}
            </Link>
          )}

          {token === null ? (
            <>
              <Link href="/login">
                <button
                  type="button"
                  className="rounded-lg border border-richblack-700 bg-richblack-800 px-3.5 py-1.5 text-sm font-medium text-richblack-100 transition hover:border-richblack-500 hover:text-richblack-5"
                >
                  Log in
                </button>
              </Link>
              <Link href="/signup">
                <button
                  type="button"
                  className="rounded-lg bg-yellow-50 px-3.5 py-1.5 text-sm font-semibold text-richblack-900 transition hover:bg-yellow-100"
                >
                  Sign up
                </button>
              </Link>
            </>
          ) : (
            <ProfileDropdown />
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="text-richblack-100 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-maxContent rounded-2xl border border-white/10 bg-richblack-900/90 px-6 py-4 shadow-2xl backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-3 text-richblack-25">
            {NavbarLinks.map((link) => (
              <li key={link.title}>
                {link.path ? (
                  <Link
                    href={link.path}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1 text-base hover:text-yellow-50"
                  >
                    {link.title}
                  </Link>
                ) : (
                  <span className="block py-1 text-base text-richblack-300">
                    {link.title}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-3 border-t border-richblack-800 pt-4">
            <ThemeToggle />
            {token === null ? (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-richblack-700 bg-richblack-800 px-4 py-2 text-sm text-richblack-100"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-yellow-50 px-4 py-2 text-sm font-semibold text-richblack-900"
                >
                  Sign up
                </Link>
              </>
            ) : (
              <ProfileDropdown />
            )}
          </div>
        </div>
      )}
    </header>
  )
}
