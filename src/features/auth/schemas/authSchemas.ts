import {z} from "zod";

export const BaseAuthSchema = z.object({
    name: z.string().trim().min(1, {error: "El nombre es requerido"}),
    email: z.string().email({error: "El correo electrónico no es válido"}),
    password: z.string().trim().min(8, {error: "La contraseña debe tener al menos 8 caracteres"}),
    confirmPassword: z.string().trim().min(1, {error: "La confirmación de contraseña es requerida"}),
});

export const singUpSchema = BaseAuthSchema.pick({
    name: true,
    email: true,
    password: true,
    confirmPassword: true,
}).refine((data) => data.password === data.confirmPassword, {
    error: "Las contraseñas no coinciden",
    path: ["confirmPassword"],

});

export type SingUpSchema = z.infer<typeof singUpSchema>;
