import Image from "next/image"
import Link from "next/link"
import { FooterLink2 } from "@/data/footer-links"

const BottomFooter = ["Privacy Policy", "Cookie Policy", "Terms"]
const Resources = [
  "Articles",
  "Blog",
  "Chart Sheet",
  "Code challenges",
  "Docs",
  "Projects",
  "Videos",
  "Workspaces",
]
const Plans = ["Paid memberships", "For students", "Business solutions"]
const Community = ["Forums", "Chapters", "Events"]

export function Footer() {
  return (
    <footer className="bg-richblack-800">
      <div className="relative mx-auto flex w-11/12 max-w-maxContent items-center justify-between gap-8 py-14 leading-6 text-richblack-400 lg:flex-row">
        <div className="flex w-full flex-col border-b border-richblack-700 pb-5 lg:flex-row">
          {/* Left Section */}
          <div className="flex flex-row flex-wrap justify-between gap-3 pl-3 lg:w-[50%] lg:border-r lg:border-richblack-700 lg:pr-5">
            <div className="mb-7 flex w-[45%] flex-col gap-3 lg:w-[30%]">
              <Link href="/" className="flex items-center gap-2.5 text-richblack-5">
                <Image
                  src="/edvora-logo.png"
                  alt="Edvora"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-lg bg-white object-contain p-0.5"
                />
                <span className="text-lg font-bold">Edvora</span>
              </Link>
              <h2 className="text-[16px] font-semibold text-richblack-50">
                Company
              </h2>
              <div className="flex flex-col gap-2">
                {["About", "Careers", "Affiliates"].map((ele) => (
                  <Link
                    key={ele}
                    href="/about"
                    className="text-[14px] transition-all duration-200 hover:text-richblack-50"
                  >
                    {ele}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mb-7 w-[48%] lg:w-[30%]">
              <h2 className="text-[16px] font-semibold text-richblack-50">
                Resources
              </h2>
              <div className="mt-2 flex flex-col gap-2">
                {Resources.map((ele) => (
                  <Link
                    key={ele}
                    href="/about"
                    className="text-[14px] transition-all duration-200 hover:text-richblack-50"
                  >
                    {ele}
                  </Link>
                ))}
              </div>
              <h2 className="mt-7 text-[16px] font-semibold text-richblack-50">
                Support
              </h2>
              <div className="mt-2 text-[14px] transition-all duration-200 hover:text-richblack-50">
                <Link href="/contact">Help Center</Link>
              </div>
            </div>

            <div className="mb-7 w-[48%] lg:w-[30%]">
              <h2 className="text-[16px] font-semibold text-richblack-50">
                Plans
              </h2>
              <div className="mt-2 flex flex-col gap-2">
                {Plans.map((ele) => (
                  <Link
                    key={ele}
                    href="/signup"
                    className="text-[14px] transition-all duration-200 hover:text-richblack-50"
                  >
                    {ele}
                  </Link>
                ))}
              </div>
              <h2 className="mt-7 text-[16px] font-semibold text-richblack-50">
                Community
              </h2>
              <div className="mt-2 flex flex-col gap-2">
                {Community.map((ele) => (
                  <Link
                    key={ele}
                    href="/about"
                    className="text-[14px] transition-all duration-200 hover:text-richblack-50"
                  >
                    {ele}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex flex-row flex-wrap justify-between gap-3 pl-3 lg:w-[50%] lg:pl-5">
            {FooterLink2.map((ele) => (
              <div key={ele.title} className="mb-7 w-[48%] lg:w-[30%]">
                <h2 className="text-[16px] font-semibold text-richblack-50">
                  {ele.title}
                </h2>
                <div className="mt-2 flex flex-col gap-2">
                  {ele.links.map((link) => (
                    <Link
                      key={link.title}
                      href={link.link}
                      className="text-[14px] transition-all duration-200 hover:text-richblack-50"
                    >
                      {link.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto flex w-11/12 max-w-maxContent flex-row items-center justify-between pb-14 text-sm text-richblack-400">
        <div className="flex w-full flex-col items-center justify-between gap-3 lg:flex-row">
          <div className="flex flex-row">
            {BottomFooter.map((ele, i) => (
              <div
                key={ele}
                className={`px-3 ${
                  i < BottomFooter.length - 1 ? "border-r border-richblack-700" : ""
                }`}
              >
                <Link
                  href="/about"
                  className="transition-all duration-200 hover:text-richblack-50"
                >
                  {ele}
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center">
            Edvora © {new Date().getFullYear()} • Built with Next.js &amp; Aceternity UI
          </div>
        </div>
      </div>
    </footer>
  )
}
