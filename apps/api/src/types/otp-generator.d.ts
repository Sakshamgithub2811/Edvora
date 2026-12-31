declare module "otp-generator" {
  interface OtpOptions {
    digits?: boolean
    lowerCaseAlphabets?: boolean
    upperCaseAlphabets?: boolean
    specialChars?: boolean
  }
  const otpGenerator: {
    generate(length?: number, options?: OtpOptions): string
  }
  export default otpGenerator
}
