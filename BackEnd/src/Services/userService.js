import { UserRepository } from "../Repository/userRepository.js";

const repository = new UserRepository();

export async function getAllUsersService(role) {

    if (role) {
        const user = await repository.listarUsersByRole(role);
        if (user.length === 0) {
            const err = new Error("Usuário não existe!")
            err.status = 404
            throw err
        }
        return user
    }

    const users = await repository.listarUsers();
    return users;
}

export async function getUserByMatriculaService(matriculaUsuario) {

    const user = await repository.buscarUserByMatricula(matriculaUsuario);

    if (user.length === 0) {
        const err = new Error("Erro, usuário não encontrado")
        err.status = 404
        throw err
    }

    return user;
}

export async function putUserService(usuario_id, nomeParam, emailParam, matriculaParam, senhaParam) {

    const user = await repository.buscarUserById(usuario_id);
    if (user.length === 0) {
        const err = new Error("Erro, usuário não encontrado")
        err.status = 404
        throw err
    }

    const nome = nomeParam ?? user[0].nome;
    const email = emailParam ?? user[0].email;
    const matricula = matriculaParam ?? user[0].matricula;
    const senha = senhaParam ?? user[0].senha;
    const role = user[0].role;

    await repository.alterarUser(usuario_id, nome, email, matricula, senha, role);
    const userUpdate = await repository.buscarUserById(usuario_id);

    const { senha: _, ...userSemSenha } = userUpdate[0];

    return userSemSenha
}

export async function deleteUserByBodyService(usuario_matricula) {
    const resultado = await repository.deletarUserByMatricula(usuario_matricula);

    if (resultado.affectedRows === 0) {
        const err = new Error("Erro, usuário não encontrado")
        err.status = 404
        throw err
    }
}

export async function deleteUserByIdService(usuario_matricula) {

    const resultado = await repository.deletarUserByMatricula(usuario_matricula);

    if (resultado.affectedRows === 0) {
        const err = new Error("Erro, usuário não encontrado")
        err.status = 404
        throw err
    }
}
