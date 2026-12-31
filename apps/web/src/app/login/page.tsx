import loginImg from "@/assets/Images/login.webp"
import { OpenRoute } from "@/components/core/Auth/OpenRoute"
import { AuthTemplate } from "@/components/core/Auth/Template"

export default function LoginPage() {
  return (
    <OpenRoute>
      <AuthTemplate
        title="Welcome Back"
        description1="Build skills for today, tomorrow, and beyond."
        description2="Education to future-proof your career."
        image={loginImg}
        formType="login"
      />
    </OpenRoute>
  )
}
