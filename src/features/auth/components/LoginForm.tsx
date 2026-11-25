"use client"

import Forms from "@/shared/components/forms/Forms"
import Label from "@/shared/components/forms/Label"
import Input from "@/shared/components/forms/Input"
import Submit from "@/shared/components/forms/Submit"



export default function LoginForm() {
    return (
        <Forms className="flex flex-col gap-4 mt-10 shadow-md p-6 rounded-md bg-white">
             <Label htmlFor="email">E-mail</Label>
            <Input
                type="email"
                placeholder="Correo electrónico"
                id="email"
            />
            <Label htmlFor="password">Password</Label>
                <Input
                    type="password"
                    placeholder="Contraseña"
                />
                <Submit>Enviar</Submit>
        </Forms>
    )
}
