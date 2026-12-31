import signupImg from "@/assets/Images/signup.webp"
import { OpenRoute } from "@/components/core/Auth/OpenRoute"
import { AuthTemplate } from "@/components/core/Auth/Template"

export default function SignupPage() {
  return (
    <OpenRoute>
      <AuthTemplate
        title="Join the millions learning to code with Edvora for free"
        description1="Build skills for today, tomorrow, and beyond."
        description2="Education to future-proof your career."
        image={signupImg}
        formType="signup"
      />
    </OpenRoute>
  )
}
