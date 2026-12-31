export function otpVerificationEmail(otp: string): string {
  return `<!DOCTYPE html>
  <html>
  <body style="font-family: Arial, sans-serif; background: #ffffff; color: #333333; padding: 24px;">
    <div style="max-width: 600px; margin: 0 auto; text-align: center;">
      <h2 style="color: #000814;">Edvora — Verify Your Email</h2>
      <p>Use the following OTP to complete your registration:</p>
      <h1 style="letter-spacing: 6px; color: #000814;">${otp}</h1>
      <p style="color: #666;">This OTP is valid for 5 minutes.</p>
    </div>
  </body>
  </html>`
}

export function passwordUpdatedEmail(email: string, name: string): string {
  return `<!DOCTYPE html>
  <html>
  <body style="font-family: Arial, sans-serif; background: #ffffff; color: #333333; padding: 24px;">
    <div style="max-width: 600px; margin: 0 auto;">
      <h2>Password Updated</h2>
      <p>Hey ${name},</p>
      <p>Your password for <strong>${email}</strong> has been updated successfully.</p>
    </div>
  </body>
  </html>`
}

export function courseEnrollmentEmail(courseName: string, name: string): string {
  return `<!DOCTYPE html>
  <html>
  <body style="font-family: Arial, sans-serif; background: #ffffff; color: #333333; padding: 24px;">
    <div style="max-width: 600px; margin: 0 auto;">
      <h2>Course Enrollment Confirmed</h2>
      <p>Dear ${name},</p>
      <p>You have successfully enrolled in <strong>${courseName}</strong> on Edvora.</p>
    </div>
  </body>
  </html>`
}

export function paymentSuccessEmail(
  name: string,
  amount: number,
  orderId: string,
  paymentId: string
): string {
  return `<!DOCTYPE html>
  <html>
  <body style="font-family: Arial, sans-serif; background: #ffffff; color: #333333; padding: 24px;">
    <div style="max-width: 600px; margin: 0 auto;">
      <h2>Course Payment Confirmation</h2>
      <p>Dear ${name},</p>
      <p>We received your payment of <strong>INR ${amount}</strong>.</p>
      <p>Order ID: ${orderId}<br/>Payment ID: ${paymentId}</p>
    </div>
  </body>
  </html>`
}

export function contactFormEmail(
  email: string,
  firstname: string,
  lastname: string,
  message: string,
  phoneNo: string,
  countrycode: string
): string {
  return `<!DOCTYPE html>
  <html>
  <body style="font-family: Arial, sans-serif; background: #ffffff; color: #333333; padding: 24px;">
    <div style="max-width: 600px; margin: 0 auto;">
      <h2>Contact Form Confirmation</h2>
      <p>Dear ${firstname} ${lastname}, thank you for contacting Edvora.</p>
      <p>Email: ${email}<br/>Phone: ${countrycode} ${phoneNo}</p>
      <p>Message: ${message}</p>
    </div>
  </body>
  </html>`
}
