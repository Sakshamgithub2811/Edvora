import { Globe, MessageSquare, Phone } from "lucide-react"
import { Footer } from "@/components/common/Footer"
import { ContactUsForm } from "@/components/core/ContactUsPage/ContactUsForm"

const contactDetails = [
  {
    icon: MessageSquare,
    heading: "Chat with us",
    description: "Our friendly team is here to help.",
    details: "support@edvora.dev",
  },
  {
    icon: Globe,
    heading: "Visit us",
    description: "Come and say hello at our office HQ.",
    details: "Bengaluru, Karnataka, India",
  },
  {
    icon: Phone,
    heading: "Call us",
    description: "Mon - Fri from 9am to 6pm IST.",
    details: "+91 80000 00000",
  },
]

export default function ContactPage() {
  return (
    <div>
      <div className="mx-auto my-16 flex w-11/12 max-w-maxContent flex-col justify-between gap-10 text-white lg:flex-row">
        <div className="lg:w-[40%]">
          <div className="flex flex-col gap-6 rounded-xl bg-richblack-800 p-6">
            {contactDetails.map((ele) => {
              const Icon = ele.icon
              return (
                <div
                  key={ele.heading}
                  className="flex flex-col gap-1 p-2 text-sm text-richblack-200"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-yellow-50" />
                    <h2 className="text-lg font-semibold text-richblack-5">
                      {ele.heading}
                    </h2>
                  </div>
                  <p className="font-medium">{ele.description}</p>
                  <p className="font-semibold text-richblack-100">{ele.details}</p>
                </div>
              )
            })}
          </div>
        </div>

        <div className="lg:w-[60%]">
          <div className="flex flex-col gap-3 rounded-xl border border-richblack-600 p-7 text-richblack-300 lg:p-12">
            <h1 className="text-4xl font-semibold leading-10 text-richblack-5">
              Got an Idea? We&apos;ve got the skills. Let&apos;s team up
            </h1>
            <p className="mb-4">
              Tell us more about yourself and what you&apos;ve got in mind.
            </p>
            <ContactUsForm />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
