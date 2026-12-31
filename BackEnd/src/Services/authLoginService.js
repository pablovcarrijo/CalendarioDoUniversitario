import jwt from "jsonwebtoken";
import { UserRepository } from "../Repository/userRepository.js";

const repositoryUser = new UserRepository();

export async function postAuthLoginService(email, senha) {

    if (!email || !senha) {
        const err = new Error("Email e senha são obrigatórios")
        err.status = 400
        throw err
    }

    const user = await repositoryUser.buscarUserByEmail(email);

    if (!user || user.length === 0) {
        const err = new Error("Email não cadastrado, por favor cadastrar")
        err.status = 404
        throw err
    }

    if (senha === user[0].senha) {

        const token = jwt.sign({ id: user[0].id }, process.env.JWT_SECRET, { expiresIn: '2h' })

        return {
            token,
            usuario: {
                id: user[0].id,
                nome: user[0].nome,
                email: user[0].email,
                matricula: user[0].matricula,
                role: user[0].role
            }
        }
        
    }
    else {
        const err = new Error("Senha inválida")
        err.status = 401
        throw err
    }


}