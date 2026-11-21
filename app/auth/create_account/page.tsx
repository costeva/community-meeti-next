import Heading from "@/components/typography/Heading";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Crear Cuenta"
}

export default function RegisterPage() {
  return (
    <>
      <Heading level={1}>Crear Cuenta</Heading>
    </>
  )
}