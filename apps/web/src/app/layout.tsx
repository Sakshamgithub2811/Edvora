import type { Metadata } from "next"
import { Edu_SA_Beginner, Inter, Roboto_Mono } from "next/font/google"
import { Navbar } from "@/components/common/Navbar"
import { StoreProvider } from "@/components/providers/StoreProvider"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const eduSa = Edu_SA_Beginner({ subsets: ["latin"], variable: "--font-edu-sa" })
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-roboto-mono" })

export const metadata: Metadata = {
  title: "Edvora — AI-Powered EdTech Platform",
  description: "Learn, build, and grow with interactive courses on Edvora",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${eduSa.variable} ${robotoMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-richblack-900 pt-[70px] font-inter text-richblack-5 antialiased">
        <StoreProvider>
          <Navbar />
          {children}
        </StoreProvider>
      </body>
    </html>
  )
}