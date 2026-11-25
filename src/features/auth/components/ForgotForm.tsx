"use client"

import Forms from "@/shared/components/forms/Forms"
import Label from "@/shared/components/forms/Label"
import Input from "@/shared/components/forms/Input"
import Submit from "@/shared/components/forms/Submit"

export default function ForgotForm() {
  return (
   <Forms>
        <Label htmlFor="email">E-mail</Label>
        <Input
            type="email"
            placeholder="Ingresa tu Correo electrónico"
            id="email"
        />
        <Submit>Recuperar</Submit>

   </Forms>  )
}
