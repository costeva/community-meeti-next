import Heading from "@/components/typography/Heading";
import ForgotForm from "@/features/auth/components/ForgotForm";
import { getMetadataTitle } from "@/shared/utils/metadata";
import { Metadata } from "next";

export const metadata:Metadata = {
    title:getMetadataTitle("Recuperar Contraseña")
}

export default function page() {
  return (
    <>
        <Heading level={1}>Recuperar Contraseña</Heading>
        <ForgotForm />
        <nav className="mt-4 flex justify-between">
        <a href="/auth/login" className="text-sm text-gray-600 hover:text-gray-800">
          ¿Ya tienes una cuenta? Inicia sesión
        </a>
        <a href="/auth/create_account" className="text-sm text-gray-600 hover:text-gray-800">
          Crear cuenta
        </a>
      </nav>
    </>
  )
}
