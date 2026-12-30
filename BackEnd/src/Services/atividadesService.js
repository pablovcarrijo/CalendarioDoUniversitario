import { AtividadesRepository } from "../Repository/atividadesRepository.js";
import { MateriasRepository } from "../Repository/materiasRepository.js";

const repository = new AtividadesRepository();
const repositorioMateria = new MateriasRepository();

export async function getAtividadeService(materia, usuario) {

    if (usuario.role === "ALUNO") {
        return await repository.listarAtividadesDoAluno(
            usuario.matricula,
            materia
        )
    }

    if (materia) {
        return await repository.listarAtividadePorMateria(materia);
    }

    return await repository.listarAtividades();
}

export async function criarAtividadeService(titulo, descricao, data_entrega, materia_id, usuario) {

    if (!materia_id || !data_entrega || !titulo) {
        const erro = new Error(
            "Título, data de entrega e id da matéria são obrigatórios"
        );
        erro.status = 400;
        throw erro;
    }

    const materia = await repositorioMateria.listarMateriaById(materia_id);

    if (materia.length === 0) {
        const erro = new Error("Matéria não encontrada");
        erro.status = 404;
        throw erro;
    }

    if (usuario.id != materia[0].professor_id &&
        usuario.role != "ADMINISTRADOR") {

        const erro = new Error(
            "Professor não pode adicionar atividades em matérias de outros professores"
        );
        erro.status = 403;
        throw erro;
    }

    return await repository.adicionarAtividadeMateria(
        titulo,
        descricao,
        data_entrega,
        materia_id
    );
}

export async function putAtividadeService(atividadeIdParam, tituloParam,
    descricaoParam, data_entregaParam, materia_idParam, usuarioParam) {

    const atividadeAnterior = await repository.listarAtividadePorId(atividadeIdParam);

    if (atividadeAnterior.length === 0) {
        const erro = new Error("Atividade não encontrada");
        erro.status = 404;
        throw erro;
    }

    const materiaAtual = await repositorioMateria.listarMateriaById(atividadeAnterior[0].materia_id);

    if (materiaAtual.length === 0) {
        const erro = new Error("Matéria atual da atividade não encontrada")
        erro.status = 404
        throw erro
    }

    if (usuarioParam.id != materiaAtual[0].professor_id && usuarioParam.role != "ADMINISTRADOR") {
        const erro = new Error("Erro, professor só pode alterar atividades dele")
        erro.status = 403
        throw erro
    }

    const titulo = tituloParam ?? atividadeAnterior[0].titulo;
    const descricao = descricaoParam ?? atividadeAnterior[0].descricao;
    const data_entrega = data_entregaParam ?? atividadeAnterior[0].data_entrega;
    const materia_id = materia_idParam ?? atividadeAnterior[0].materia_id;

    const novaMateria = await repositorioMateria.listarMateriaById(materia_id);

    if (novaMateria.length === 0) {
        const erro = new Error("Nova matéria não encontrada")
        erro.status = 404
        throw erro
    }

    if (usuarioParam.id != novaMateria[0].professor_id && usuarioParam.role != "ADMINISTRADOR") {
        const erro = new Error("Erro, professor não pode mover atividade para matéria que não é dele")
        erro.status = 403
        throw erro
    }

    const updated = await repository.alterarAtividade(atividadeIdParam, titulo, descricao, data_entrega, materia_id);

    if (updated.affectedRows > 0) {
        const atividadeUpdated = await repository.listarAtividadePorId(atividadeIdParam);
        return atividadeUpdated
    }
    else {
        const erro = new Error("Erro ao atualizar")
        erro.status = 404
        throw erro
    }

}

export async function deleteAtividadeService(idDelete, usuario) {

    const atividade = await repository.listarAtividadePorId(idDelete);

    if (atividade.length === 0) {
        const err = new Error("Erro, atividade não encontrada")
        err.status = 404
        throw err
    }

    const materiaId = atividade[0].materia_id;

    const materia = await repositorioMateria.listarMateriaById(materiaId);

    if (materia.length === 0) {
        const err = new Error("Matéria vinculada à atividade não encontrada")
        err.status = 404
        throw err
    }

    if (materia[0].professor_id != usuario.id && usuario.role != "ADMINISTRADOR") {
        const err = new Error("Erro, essa atividade não pertence a esse professor")
        err.status = 403
        throw err
    }

    const resultado = await repository.deletarAtividade(idDelete);

    if (resultado.affectedRows > 0) {
        return resultado
    }
    else {
        const err = new Error("Erro, não foi possíve deletar atividade")
        err.status = 500
        throw err
    }
}