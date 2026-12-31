import { AlunoMateriaRepository } from "../Repository/alunoMateriaRepository.js"
import { UserRepository } from '../Repository/userRepository.js';
import { MateriasRepository } from '../Repository/materiasRepository.js';

const repository = new AlunoMateriaRepository();
const repositoryUser = new UserRepository();
const repositoryMateria = new MateriasRepository();

export async function getAlunoMateriaAllService(matricula) {

    const materias = await repository.listarMateriasDoAluno(matricula);
    return materias;

}

export async function getAlunoMateriaByMatriculaService(matricula_aluno) {

    const aluno_existe = await repositoryUser.buscarUserByMatricula(matricula_aluno);

    if (aluno_existe.length === 0) {
        const err = new Error("Aluno não cadastrado")
        err.status = 404
        throw err
    }

    if (aluno_existe[0].role !== "ALUNO") {
        const err = new Error("Essa matrícula não pertence a um aluno")
        err.status = 404
        throw err
    }

    const aluno_materia = await repository.listarMateriasDoAluno(matricula_aluno);

    if (aluno_materia.length === 0) {
        const err = new Error("Aluno sem nenhuma matéria")
        err.status = 404
        throw err
    }

    return aluno_materia
}

export async function getAlunoMateriaByIdService(materia_id) {

    const materia_existe = await repositoryMateria.listarMateriaById(materia_id);
    if (materia_existe.length === 0) {
        const err = new Error("Matéria não existe")
        err.status = 404
        throw err
    }

    const materia_aluno = await repository.listarAlunosDaMateria(materia_id);
    if (materia_aluno.length === 0) {
        const err = new Error("Matéria sem aluno")
        err.status = 404
        throw err
    }

    return materia_aluno

}

export async function postAlunoMateriaService(matricula, materia_id) {

    if (!materia_id) {
        const err = new Error("Erro, insira a matrícula e o id da matéria")
        err.status = 400
        throw err
    }

    await repository.adicionarAlunoMateria(matricula, materia_id);


}

export async function deleteAlunoMateriaByMateriaService(materia_id, matricula) {

    if (!materia_id) {
        const err = new Error("Informe o id da matéria")
        err.status = 400
        throw err
    }

    const resultado = await repository.deletarAlunoMateria(matricula, materia_id);

    if (resultado.affectedRows === 0) {
        const err = new Error("Erro ao deletar")
        err.status = 404
        throw err
    }

}

export async function deleteAlunoMateriaByMatriculaMateriaService(matricula, materia_id) {

    if (!matricula || !materia_id) {
        const err = new Error("Informe a matrícula e o id da matéria")
        err.status = 400
        throw err
    }

    const resultado = await repository.deletarAlunoMateria(matricula, materia_id);

    if (resultado.affectedRows === 0) {
        const err = new Error("Erro ao deletar")
        err.status = 404
        throw err
    }
}