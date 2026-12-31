"use client"

import { useState, type ChangeEvent, type FormEvent } from "react"
import { toast } from "react-hot-toast"
import CountryCode from "@/data/countrycode.json"
import { apiConnector } from "@/services/apiConnector"
import { contactusEndpoint } from "@/services/apis"

export function ContactUsForm() {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    countrycode: "+91",
    phoneNo: "",
    message: "",
  })

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const submitContactForm = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await apiConnector<{ success: boolean }>(
        "POST",
        contactusEndpoint.CONTACT_US_API,
        formData
      )
      if (res.data?.success) {
        toast.success("Message sent successfully!")
        setFormData({
          firstname: "",
          lastname: "",
          email: "",
          countrycode: "+91",
          phoneNo: "",
          message: "",
        })
      }
    } catch {
      toast.error("Could not send message. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={submitContactForm}>
      <div className="flex flex-col gap-5 lg:flex-row">
        <div className="flex flex-col gap-2 lg:w-[48%]">
          <label htmlFor="firstname" className="lable-style">
            First Name
          </label>
          <input
            id="firstname"
            name="firstname"
            type="text"
            required
            placeholder="Enter first name"
            className="form-style"
            value={formData.firstname}
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col gap-2 lg:w-[48%]">
          <label htmlFor="lastname" className="lable-style">
            Last Name
          </label>
          <input
            id="lastname"
            name="lastname"
            type="text"
            placeholder="Enter last name"
            className="form-style"
            value={formData.lastname}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="lable-style">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="Enter email address"
          className="form-style"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="phoneNo" className="lable-style">
          Phone Number
        </label>
        <div className="flex gap-4">
          <select
            name="countrycode"
            className="form-style w-[100px]"
            value={formData.countrycode}
            onChange={handleChange}
          >
            {CountryCode.map((ele, i) => (
              <option key={`${ele.code}-${i}`} value={ele.code}>
                {ele.code} - {ele.country}
              </option>
            ))}
          </select>
          <input
            id="phoneNo"
            name="phoneNo"
            type="tel"
            required
            placeholder="12345 67890"
            className="form-style flex-1"
            value={formData.phoneNo}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="lable-style">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="Enter your message here"
          className="form-style"
          value={formData.message}
          onChange={handleChange}
        />
      </div>

      <button
        disabled={loading}
        type="submit"
        className="rounded-md bg-yellow-50 px-6 py-3 text-center text-[15px] font-bold text-black shadow-[2px_2px_0px_0px_rgba(255,255,255,0.18)] transition-all duration-200 hover:scale-[0.98] disabled:bg-richblack-500"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  )
}
