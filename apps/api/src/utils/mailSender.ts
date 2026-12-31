import nodemailer from "nodemailer"

export async function mailSender(
  email: string,
  title: string,
  body: string
): Promise<unknown> {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    })

    const info = await transporter.sendMail({
      from: `"Edvora" <${process.env.MAIL_USER ?? "noreply@edvora.dev"}>`,
      to: email,
      subject: title,
      html: body,
    })
    return info
  } catch (error) {
    console.error("mailSender error:", error)
    return null
  }
}
