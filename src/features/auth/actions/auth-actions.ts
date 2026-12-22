"use server"
import { SingUpSchema,singUpSchema } from "../schemas/authSchemas";
import { authService } from "../services/AuthService";

export async function signUpAction(button: SingUpSchema) {
    const data = singUpSchema.safeParse(button);
            if (!data.success) {
                return {error:'Hubo un error',
                    success:''
                }
            }
          await authService.register(data.data); 
}
