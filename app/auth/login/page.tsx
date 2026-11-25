import Heading from "@/components/typography/Heading";
import LoginForm from "@/features/auth/components/LoginForm";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Iniciar Sesión"
}

export default function LoginPage() {
  return (
    <>
      <Heading level={1}>Iniciar Sesión</Heading>
      <LoginForm />

      <nav className="mt-4 flex justify-between">
        <Link href="/auth/forgot_password" className="text-sm text-gray-600 hover:text-gray-800">
          ¿Olvidaste tu contraseña?
        </Link>
        <Link href="/auth/create_account" className="text-sm text-gray-600 hover:text-gray-800">
          Crear cuenta
        </Link>
      </nav>
    </>
  )
}