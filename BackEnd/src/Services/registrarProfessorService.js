import { UserRepository } from "../Repository/userRepository.js";

const repository = new UserRepository();

export async function postRegistrarProfessorService(nome, email, matricula, senha) {
    if (nome && email && matricula && senha) {
        const resultado = await repository.adicionarUser(nome, email, matricula, senha, "PROFESSOR");
        return resultado

    }
    const err = new Error("Algum campo não preenchido")
    err.status = 400
    throw err
}