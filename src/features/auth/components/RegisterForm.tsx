"use client"

import Forms from "@/shared/components/forms/Forms";
import Label from "@/shared/components/forms/Label"
import Input from "@/shared/components/forms/Input"
import Submit from "@/shared/components/forms/Submit"
import Error from "@/shared/components/forms/FormsErrors"
import { useForm } from "react-hook-form";
import { SingUpSchema, singUpSchema } from "../schemas/authSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpAction } from "../actions/auth-actions";



export default function RegisterForm() {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(singUpSchema),
        mode:'all',

    });
       

    const onSubmit = async (data:SingUpSchema) => {
       await signUpAction(data);


    }

    return (
        <Forms
            onSubmit={handleSubmit(onSubmit)}
        >

            <Label htmlFor="name">Nombre</Label>
            <Input
                type="text"
                placeholder="Nombre completo"
                id="name"
                {...register("name")}
            />
            {errors.name && <Error>{errors.name.message}</Error>}
            <Label htmlFor="email">E-mail</Label>
            <Input
                type="email"
                placeholder="Correo electrónico"
                id="email"
                {...register("email")}
            />
            {errors.email && <Error>{errors.email.message}</Error>}
            <Label htmlFor="password">Password</Label>
            <Input
                type="password"
                placeholder="Contraseña"
                id="password"
                {...register("password")}
            />
            {errors.password && <Error>{errors.password.message}</Error>}
            <Label htmlFor="confirmPassword">Confirmar Password</Label>
            <Input
                type="password"
                placeholder="Confirmar contraseña"
                id="confirmPassword"
                {...register("confirmPassword")}
            />
            {errors.confirmPassword && <Error>{errors.confirmPassword.message}</Error>}
            <Submit>Registrar</Submit>
        </Forms>
    )
}
