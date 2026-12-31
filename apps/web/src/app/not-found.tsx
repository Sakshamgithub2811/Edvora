import Link from "next/link"

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center gap-4 text-center text-white">
      <h1 className="text-5xl font-bold text-yellow-50">404</h1>
      <p className="text-xl text-richblack-200">Error - Page Not Found</p>
      <Link
        href="/"
        className="mt-2 rounded-lg bg-yellow-50 px-5 py-2.5 font-semibold text-richblack-900"
      >
        Back to Home
      </Link>
    </div>
  )
}
