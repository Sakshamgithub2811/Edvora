"use client"

import { IconBtn } from "./IconBtn"

export interface ConfirmationModalData {
  text1: string
  text2: string
  btn1Text: string
  btn2Text: string
  btn1Handler: () => void
  btn2Handler: () => void
}

export function ConfirmationModal({
  modalData,
}: {
  modalData: ConfirmationModalData
}) {
  return (
    <div className="fixed inset-0 z-[1000] !mt-0 grid place-items-center overflow-auto bg-black/50 backdrop-blur-sm">
      <div className="w-11/12 max-w-[360px] rounded-xl border border-richblack-600 bg-richblack-800 p-6 shadow-2xl">
        <p className="text-2xl font-semibold text-richblack-5">{modalData.text1}</p>
        <p className="mb-6 mt-3 leading-6 text-richblack-200">{modalData.text2}</p>
        <div className="flex items-center gap-x-4">
          <IconBtn onclick={modalData.btn1Handler} text={modalData.btn1Text} />
          <button
            type="button"
            className="cursor-pointer rounded-md bg-richblack-200 px-5 py-2 font-semibold text-richblack-900 transition hover:bg-richblack-100"
            onClick={modalData.btn2Handler}
          >
            {modalData.btn2Text}
          </button>
        </div>
      </div>
    </div>
  )
}
