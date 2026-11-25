import Heading from "@/components/typography/Heading";
import RegisterForm from "@/features/auth/components/RegisterForm";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Crear Cuenta"
}

export default function RegisterPage() {
  return (
    <>
      <Heading level={1}>Crear Cuenta</Heading>
      <RegisterForm />
      <nav className="mt-4 flex justify-between">
      <Link href="/auth/login" className="mt-4 text-sm text-gray-600 hover:text-gray-800">
        ¿Ya tienes una cuenta? Inicia sesión
      </Link>
      <Link href="/auth/forgot_password" className="mt-2 text-sm text-gray-600 hover:text-gray-800">
        ¿Olvidaste tu contraseña?
      </Link>
      </nav>
    </>
  )
}