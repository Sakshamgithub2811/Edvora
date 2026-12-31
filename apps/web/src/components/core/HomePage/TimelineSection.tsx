import Image from "next/image"
import Logo1 from "@/assets/TimeLineLogo/Logo1.svg"
import Logo2 from "@/assets/TimeLineLogo/Logo2.svg"
import Logo3 from "@/assets/TimeLineLogo/Logo3.svg"
import Logo4 from "@/assets/TimeLineLogo/Logo4.svg"
import TimeLineImage from "@/assets/Images/TimelineImage.png"

const TimeLine = [
  {
    Logo: Logo1,
    Heading: "Leadership",
    Description: "Fully committed to the success company",
  },
  {
    Logo: Logo2,
    Heading: "Responsibility",
    Description: "Students will always be our top priority",
  },
  {
    Logo: Logo3,
    Heading: "Flexibility",
    Description: "The ability to switch is an important skill",
  },
  {
    Logo: Logo4,
    Heading: "Solve the problem",
    Description: "Code your way to a solution",
  },
]

export function TimelineSection() {
  return (
    <div className="mb-20 flex flex-col items-center gap-20 lg:flex-row">
      <div className="flex flex-col gap-14 lg:w-[45%] lg:gap-3">
        {TimeLine.map((ele, i) => (
          <div className="flex flex-col lg:gap-3" key={ele.Heading}>
            <div className="flex gap-6">
              <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white shadow-[0_0_62px_0_#00000012]">
                <Image src={ele.Logo} alt={ele.Heading} width={24} height={24} />
              </div>
              <div>
                <h3 className="text-[18px] font-semibold text-richblack-900">
                  {ele.Heading}
                </h3>
                <p className="text-base text-richblack-700">{ele.Description}</p>
              </div>
            </div>
            {i < TimeLine.length - 1 && (
              <div className="hidden h-14 w-[26px] border-r border-dotted border-richblack-100 lg:block" />
            )}
          </div>
        ))}
      </div>

      <div className="relative h-fit w-fit shadow-[0px_0px_30px_0px] shadow-blue-200">
        <div className="flex flex-col gap-4 bg-caribbeangreen-700 py-5 uppercase text-white lg:absolute lg:bottom-0 lg:left-[50%] lg:translate-x-[-50%] lg:translate-y-[50%] lg:flex-row lg:gap-0 lg:py-10">
          <div className="flex items-center gap-5 border-caribbeangreen-300 px-7 lg:border-r lg:px-14">
            <h3 className="w-[75px] text-3xl font-bold">10</h3>
            <p className="w-[75px] text-sm text-caribbeangreen-300">
              Years experiences
            </p>
          </div>
          <div className="flex items-center gap-5 px-7 lg:px-14">
            <h3 className="w-[75px] text-3xl font-bold">250</h3>
            <p className="w-[75px] text-sm text-caribbeangreen-300">
              Types of courses
            </p>
          </div>
        </div>
        <Image
          src={TimeLineImage}
          alt="Edvora learning timeline"
          className="h-[400px] object-cover shadow-[20px_20px_0px_0px_#ffffff] lg:h-fit"
        />
      </div>
    </div>
  )
}
