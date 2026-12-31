import { UserRepository } from "../Repository/userRepository.js";

const repository = new UserRepository();

export async function postRegistrarAlunoService(nome, email, matricula, senha) {

    if (nome && email && matricula && senha) {
        const resultado = await repository.adicionarUser(nome, email, matricula, senha, "ALUNO");
        return resultado

    }

    const err = new Error("Erro, preencha todos os campos")
    err.status = 400
    throw err
}