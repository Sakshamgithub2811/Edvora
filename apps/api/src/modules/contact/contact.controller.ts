import type { Request, Response } from "express"
import { contactFormEmail } from "../../mail/templates/index.js"
import { mailSender } from "../../utils/mailSender.js"

export async function contactUsController(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const {
      email = "",
      firstname = "",
      lastname = "",
      message = "",
      phoneNo = "",
      countrycode = "",
    } = req.body as Record<string, string>

    await mailSender(
      email,
      "Your Data send successfully",
      contactFormEmail(email, firstname, lastname, message, phoneNo, countrycode)
    )
    res.json({ success: true, message: "Email send successfully" })
  } catch (error) {
    console.error("contactUsController error:", error)
    res.status(500).json({ success: false, message: "Something went wrong..." })
  }
}
