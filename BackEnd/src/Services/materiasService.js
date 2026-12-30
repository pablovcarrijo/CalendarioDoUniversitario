import { MateriasRepository } from "../Repository/materiasRepository.js";
import { UserRepository } from "../Repository/userRepository.js";

const repository = new MateriasRepository();
const repositoryUser = new UserRepository();

export async function getMateriaService(nome) {

    if (nome) {
        const materia = await repository.listarMateriaByNome(nome);
        if (materia.length > 0) {
            return materia
        }
        else {
            const err = new Error("Matéria não existe")
            err.status = 404
            throw err
        }
    }

    return await repository.listarMaterias();

}

export async function postMateriaService(nome, descricao, professor_id) {

    if (!nome) {
        const err = new Error("Erro, nome da matéria é obrigatório")
        err.status = 400
        throw err
    }

    return await repository.adicionarMateria(nome, descricao, professor_id);
}

export async function postByIdMateriaService(nome, descricao, professor_id) {

    if (!nome) {
        const err = new Error("Erro, nome da matéria é obrigatório")
        err.status = 400
        throw err
    }

    const professor = await repositoryUser.buscarUserById(professor_id)
    if(professor.length === 0){
        const err = new Error("Professor não encontrado")
        err.status = 404;
        throw err;
    }

    return await repository.adicionarMateria(nome, descricao, professor_id);
}

export async function putMateriaService(materiaId, nomeParam, descricaoParam, usuario) {
    const materiaAnterior = await repository.listarMateriaById(materiaId);

    if (materiaAnterior.length === 0) {
        const err = new Error("Matéria não encontrada")
        err.status = 404
        throw err
    }

    if (
        usuario.role !== "ADMINISTRADOR" &&
        String(materiaAnterior[0].professor_id) !== String(usuario.id)
    ) {
        const err = new Error(
            "Você só pode alterar suas próprias matérias"
        );
        err.status = 403;
        throw err;
    }

    const nome = nomeParam ?? materiaAnterior[0].nome;
    const descricao = descricaoParam ?? materiaAnterior[0].descricao;

    const updated = await repository.alterarMateria(materiaId, nome, descricao);

    if (updated.affectedRows > 0) {
        return await repository.listarMateriaById(materiaId);
    }

    const err = new Error("Erro ao atualizar matéria")
    err.status = 404
    throw err

}

export async function deleteMateriaService(idDelete, usuario) {

    const materia = await repository.listarMateriaById(idDelete);

    if (materia.length === 0) {
        const err = new Error("Erro, matéria não encontrada")
        err.status = 404
        throw err
    }

    if (usuario.role !== "ADMINISTRADOR" &&
        String(materia[0].professor_id) !== String(usuario.id)) {

        const err = new Error("Você só pode exlcuir suas próprias matérias")
        err.status = 403
        throw err
    }

    const resultado = await repository.deletarMateria(idDelete);

    if (resultado.affectedRows === 0) {
        const err = new Error("Erro, matéria não encontrada")
        err.status = 404
        throw err
    }

}