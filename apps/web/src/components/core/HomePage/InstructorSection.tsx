import Image from "next/image"
import { ArrowRight } from "lucide-react"
import InstructorImg from "@/assets/Images/Instructor.png"
import { CTAButton } from "./CTAButton"
import { HighlightText } from "./HighlightText"

export function InstructorSection() {
  return (
    <div className="flex flex-col items-center gap-20 lg:flex-row">
      <div className="lg:w-[50%]">
        <Image
          src={InstructorImg}
          alt="Become an Instructor on Edvora"
          className="shadow-[-20px_-20px_0_0_#ffffff]"
        />
      </div>
      <div className="flex flex-col gap-10 lg:w-[50%]">
        <h2 className="text-4xl font-semibold lg:w-[50%]">
          Become an
          <HighlightText text="instructor" />
        </h2>
        <p className="w-[90%] text-justify text-[16px] font-medium text-richblack-300">
          Instructors from around the world teach millions of students on
          Edvora. We provide the tools and skills to teach what you love.
        </p>
        <div className="w-fit">
          <CTAButton active linkto="/signup">
            <div className="flex items-center gap-3">
              Start Teaching Today
              <ArrowRight className="h-4 w-4" />
            </div>
          </CTAButton>
        </div>
      </div>
    </div>
  )
}
