import { SingUpSchema } from "../schemas/authSchemas";
import { auth } from "@/lib/auth";

class AuthService {

    async register(credential:SingUpSchema) {
       const { name,email,password } = credential;


       await auth.api.signUpEmail({body:
        {
        name,
        email,
        password
       }})
    }
}

export const authService = new AuthService();