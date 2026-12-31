import type { ReactNode } from "react"

interface IconBtnProps {
  text: string
  onclick?: () => void
  children?: ReactNode
  disabled?: boolean
  outline?: boolean
  customClasses?: string
  type?: "button" | "submit" | "reset"
}

export function IconBtn({
  text,
  onclick,
  children,
  disabled = false,
  outline = false,
  customClasses = "",
  type = "button",
}: IconBtnProps) {
  return (
    <button
      disabled={disabled}
      onClick={onclick}
      type={type}
      className={`flex cursor-pointer items-center gap-x-2 rounded-md px-5 py-2 font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${
        outline
          ? "border border-yellow-50 bg-transparent text-yellow-50 hover:bg-yellow-50/10"
          : "bg-yellow-50 text-richblack-900 hover:bg-yellow-100"
      } ${customClasses}`}
    >
      {children ? (
        <>
          <span className={outline ? "text-yellow-50" : ""}>{text}</span>
          {children}
        </>
      ) : (
        text
      )}
    </button>
  )
}
