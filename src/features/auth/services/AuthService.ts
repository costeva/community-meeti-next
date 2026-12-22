import { SingUpSchema } from "../schemas/authSchemas";

class AuthService {

    async register(credential:SingUpSchema) {
       const { name,email,password } = credential;
    }
}

export const authService = new AuthService();