import {
    getAlunoMateriaAllService,
    getAlunoMateriaByMatriculaService,
    getAlunoMateriaByIdService,
    postAlunoMateriaService,
    deleteAlunoMateriaByMateriaService,
    deleteAlunoMateriaByMatriculaMateriaService
} from "../Services/alunoMateriaService.js";



export async function getAlunoMateriaAllController(req, res) {

    try {
        const matricula = req.usuario.matricula
        const materias_aluno = await getAlunoMateriaAllService(matricula)
        return res.status(200).json(materias_aluno)

    } catch (err) {
        console.log(err)
        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao buscar matérias do aluno"
        });
    }
}

export async function getAlunoMateriaByMatriculaController(req, res) {
    try {

        const matricula_aluno = req.params.matricula;
        const aluno_materia = await getAlunoMateriaByMatriculaService(matricula_aluno)

        return res.status(200).json(aluno_materia)

    } catch (err) {
        console.log(err)
        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao buscar matéria do aluno"
        });
    }
}

export async function getAlunoMateriaByIdController(req, res) {

    try {

        const materia_id = req.params.id;
        const materia_aluno = await getAlunoMateriaByIdService(materia_id)

        return res.status(200).json({ materia_aluno })

    } catch (err) {
        console.log(err)
        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao buscar alunos da matéria"
        });
    }

}

export async function postAlunoMateriaController(req, res) {

    try {

        const matricula = req.usuario.matricula
        const materia_id = req.body.materia_id

        await postAlunoMateriaService(matricula, materia_id)

        return res.status(201).json({
            mensagem: "Aluno cadastrado na matéria com sucesso"
        })

    } catch (err) {
        console.log(err)
        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao cadastrar aluno na matéria"
        });
    }
}

export async function deleteAlunoMateriaByMateriaController(req, res) {

    try {

        const materia_id = req.params.materia_id
        const matricula = req.usuario.matricula

        await deleteAlunoMateriaByMateriaService(materia_id, matricula)

        return res.status(204).send()

    } catch (err) {
        console.log(err)
        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao remover aluno da matéria"
        });
    }

}

export async function deleteAlunoMateriaByMatriculaMateriaController(req, res) {

    try {

        const materia_id = req.params.materia_id
        const matricula = req.params.matricula

        await deleteAlunoMateriaByMatriculaMateriaService(matricula, materia_id)

        return res.status(204).send()

    } catch (err) {
        console.log(err)
        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao remover aluno da matéria"
        });
    }
}