import Image from "next/image"
import CompareWithOthers from "@/assets/Images/Compare_with_others.png"
import KnowYourProgress from "@/assets/Images/Know_your_progress.png"
import PlanYourLessons from "@/assets/Images/Plan_your_lessons.png"
import { CTAButton } from "./CTAButton"
import { HighlightText } from "./HighlightText"

export function LearningLanguageSection() {
  return (
    <div className="my-10">
      <div className="my-10 text-center text-4xl font-semibold text-richblack-900">
        Your swiss knife for
        <HighlightText text="learning any language" />
        <div className="mx-auto mt-3 text-center text-base font-medium leading-6 text-richblack-700 lg:w-[75%]">
          Using spin making learning multiple languages easy. With 20+ languages,
          realistic voice-over, progress tracking, custom schedule and more.
        </div>

        <div className="mt-8 flex flex-col items-center justify-center lg:mt-0 lg:flex-row">
          <Image
            src={KnowYourProgress}
            alt="Know your progress"
            className="object-contain lg:-mr-32"
          />
          <Image
            src={CompareWithOthers}
            alt="Compare with others"
            className="-mt-12 object-contain lg:-mb-10 lg:-mt-0"
          />
          <Image
            src={PlanYourLessons}
            alt="Plan your lessons"
            className="-mt-16 object-contain lg:-ml-36 lg:-mt-5"
          />
        </div>
      </div>

      <div className="mx-auto -mt-8 mb-8 w-fit lg:mb-20">
        <CTAButton active linkto="/signup">
          Learn More
        </CTAButton>
      </div>
    </div>
  )
}
