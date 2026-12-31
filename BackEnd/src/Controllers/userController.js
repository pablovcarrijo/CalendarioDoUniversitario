import {
    getAllUsersService,
    getUserByMatriculaService,
    putUserService,
    deleteUserByBodyService,
    deleteUserByIdService
} from "../Services/userService.js";


export async function getAllUsersController(req, res) {
    try {

        const { role } = req.query

        const resposta = await getAllUsersService(role)

        return res.status(200).json(resposta)

    } catch (err) {
        console.log(err);

        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao buscar usuários"
        });
    }
}

export async function getUserByMatriculaController(req, res) {
    try {

        const matriculaUsuario = req.params.matricula
        const resposta = await getUserByMatriculaService(matriculaUsuario)
        return res.status(200).json(resposta)

    } catch (err) {
        console.log(err);

        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao buscar usuário"
        });
    }
}

export async function putUserController(req, res) {
    try {

        const usuario_id = req.usuario.id
        const { nome, email, matricula, senha } = req.body

        const response = await putUserService(usuario_id, nome, email, matricula, senha)

        return res.status(200).json({
            mensagem: "Usuário atualizado",
            user: response
        })

    } catch (err) {
        console.log(err);

        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao atualizar usuário"
        });
    }
}

export async function deleteUserByBodyController(req, res) {
    try {
        const usuario_matricula = req.usuario.matricula

        await deleteUserByBodyService(usuario_matricula)

        res.clearCookie("token")

        return res.status(204).send();

    } catch (err) {
        console.log(err);

        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao deletar usuário"
        });
    }
}

export async function deleteUserByIdController(req, res) {
    try {
        const usuario_matricula = req.params.matricula

        await deleteUserByIdService(usuario_matricula)

        return res.status(204).send()

    } catch (err) {
        console.log(err);

        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao deletar usuário"
        });
    }
}