import Image from "next/image"
import BannerImage1 from "@/assets/Images/aboutus1.webp"
import BannerImage2 from "@/assets/Images/aboutus2.webp"
import BannerImage3 from "@/assets/Images/aboutus3.webp"
import FoundingStory from "@/assets/Images/FoundingStory.png"
import { Footer } from "@/components/common/Footer"
import { ContactUsForm } from "@/components/core/ContactUsPage/ContactUsForm"
import { HighlightText } from "@/components/core/HomePage/HighlightText"

const Stats = [
  { count: "5K+", label: "Active Students" },
  { count: "10+", label: "Mentors" },
  { count: "200+", label: "Courses" },
  { count: "50+", label: "Awards" },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-richblack-700">
        <div className="relative mx-auto flex w-11/12 max-w-maxContent flex-col justify-between gap-10 text-center text-white">
          <header className="mx-auto py-20 text-4xl font-semibold lg:w-[70%]">
            Driving Innovation in Online Education for a
            <HighlightText text="Brighter Future" />
            <p className="mx-auto mt-3 text-center text-base font-medium text-richblack-300 lg:w-[95%]">
              Edvora is at the forefront of driving innovation in online
              education. We are passionate about creating a brighter future by
              offering cutting-edge courses and nurturing a vibrant learning
              community.
            </p>
          </header>
          <div className="h-[70px] sm:h-[150px] lg:h-[180px]" />
          <div className="absolute bottom-0 left-[50%] grid w-[100%] translate-x-[-50%] translate-y-[30%] grid-cols-3 gap-3 lg:gap-5">
            <Image src={BannerImage1} alt="Edvora learning 1" className="rounded-lg" />
            <Image src={BannerImage2} alt="Edvora learning 2" className="rounded-lg" />
            <Image src={BannerImage3} alt="Edvora learning 3" className="rounded-lg" />
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="border-b border-richblack-700">
        <div className="mx-auto flex w-11/12 max-w-maxContent flex-col justify-between gap-10 text-richblack-500">
          <div className="h-[100px]" />
          <p className="mx-auto py-5 pb-20 text-center text-xl font-semibold text-white md:text-4xl">
            We are passionate about revolutionizing the way we learn. Our
            innovative platform <HighlightText text="combines technology" />,{" "}
            <span className="bg-gradient-to-b from-[#FF512F] to-[#F09819] bg-clip-text font-bold text-transparent">
              expertise
            </span>
            , and community to create an{" "}
            <span className="bg-gradient-to-b from-[#E65C00] to-[#F9D423] bg-clip-text font-bold text-transparent">
              unparalleled educational experience.
            </span>
          </p>
        </div>
      </section>

      {/* Founding Story */}
      <section>
        <div className="mx-auto flex w-11/12 max-w-maxContent flex-col justify-between gap-10 text-richblack-500">
          <div className="flex flex-col items-center justify-between gap-10 lg:flex-row">
            <div className="my-20 flex flex-col gap-6 lg:w-[50%]">
              <h2 className="bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCB045] bg-clip-text text-4xl font-semibold text-transparent">
                Our Founding Story
              </h2>
              <p className="text-base font-medium text-richblack-300">
                Our e-learning platform was born out of a shared vision and
                passion for transforming education. We set out to build a
                modern, accessible, and deeply practical engineering curriculum.
              </p>
              <p className="text-base font-medium text-richblack-300">
                Today, Edvora empowers learners and instructors globally with
                structured courses, hands-on projects, and interactive progress
                tracking.
              </p>
            </div>
            <div>
              <Image
                src={FoundingStory}
                alt="Founding story"
                className="rounded-lg shadow-[0_0_20px_0] shadow-[#FC6767]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-richblack-700">
        <div className="mx-auto grid w-11/12 max-w-maxContent grid-cols-2 gap-10 text-center md:grid-cols-4">
          {Stats.map((data) => (
            <div className="flex flex-col py-10" key={data.label}>
              <h3 className="text-[30px] font-bold text-richblack-5">
                {data.count}
              </h3>
              <p className="text-[16px] font-semibold text-richblack-300">
                {data.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="mx-auto my-20 w-11/12 max-w-[650px] text-white">
        <h2 className="text-center text-4xl font-semibold">Get in Touch</h2>
        <p className="mb-8 mt-3 text-center text-richblack-300">
          We&apos;d love to hear from you. Please fill out this form.
        </p>
        <ContactUsForm />
      </section>

      <Footer />
    </div>
  )
}
