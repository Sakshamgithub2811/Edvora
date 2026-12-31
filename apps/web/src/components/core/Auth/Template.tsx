"use client"

import Image, { type StaticImageData } from "next/image"
import frameImg from "@/assets/Images/frame.png"
import { useAppSelector } from "@/store"
import { LoginForm } from "./LoginForm"
import { SignupForm } from "./SignupForm"

interface AuthTemplateProps {
  title: string
  description1: string
  description2: string
  image: StaticImageData
  formType: "login" | "signup"
}

export function AuthTemplate({
  title,
  description1,
  description2,
  image,
  formType,
}: AuthTemplateProps) {
  const { loading } = useAppSelector((state) => state.auth)

  return (
    <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
      {loading ? (
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-richblack-700 border-t-yellow-50" />
      ) : (
        <div className="mx-auto flex w-11/12 max-w-maxContent flex-col-reverse justify-between gap-y-12 py-12 md:flex-row md:gap-x-12 md:gap-y-0">
          <div className="mx-auto w-11/12 max-w-[450px] md:mx-0">
            <h1 className="text-[1.875rem] font-semibold leading-[2.375rem] text-richblack-5">
              {title}
            </h1>
            <p className="mt-4 text-[1.125rem] leading-[1.625rem]">
              <span className="text-richblack-100">{description1}</span>{" "}
              <span className="font-edu-sa font-bold italic text-richblue-100">
                {description2}
              </span>
            </p>
            {formType === "signup" ? <SignupForm /> : <LoginForm />}
          </div>
          <div className="relative mx-auto w-11/12 max-w-[450px] md:mx-0">
            <Image src={frameImg} alt="Pattern" width={558} height={504} />
            <Image
              src={image}
              alt="Students learning on Edvora"
              width={558}
              height={504}
              className="absolute -top-4 right-4 z-10 rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  )
}
