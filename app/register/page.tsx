
import RegisterForm from "@/components/auth/register-form"
import { ThemeToggle } from "../../components/theme-toggle"

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <header className="w-full flex justify-end p-4">
        <ThemeToggle />
      </header>
      <section className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-md">
          <RegisterForm />
        </div>
      </section>
    </main>
  )
}
