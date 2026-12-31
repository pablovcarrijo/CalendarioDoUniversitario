import {
    getMateriaService,
    postMateriaService,
    postByIdMateriaService,
    deleteMateriaService,
    putMateriaService
} from "../Services/materiasService.js";

export async function getMateriaController(req, res) {

    try {

        const { nome } = req.query;

        const resultado = await getMateriaService(nome)
        return res.status(200).json(resultado)

    } catch (err) {
        console.log(err)
        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao buscar matéria"
        });
    }
}

export async function postMateriaController(req, res) {

    try {
        const { nome, descricao } = req.body;
        const professor_id = req.usuario.id;

        const materiaCriada = await postMateriaService(nome, descricao, professor_id)

        return res.status(201).json({
            mensagem: "Matéria criada com sucesso!",
            materia: materiaCriada
        })

    } catch (err) {
        console.log(err)
        return res.status(err.status || 500).json({
            mensagem: err.status ? err.message : "Erro ao criar matéria(s)"
        })
    }
}

export async function postByIdMateriaController(req, res) {
    try {
        const { nome, descricao } = req.body;
        const professor_id = req.params.id;

        const materiaCriada = await postByIdMateriaService(nome, descricao, professor_id)

        return res.status(201).json({
            mensagem: "Matéria criada com sucesso!",
            materia: materiaCriada
        })

    } catch (err) {
        console.log(err)
        return res.status(err.status || 500).json({
            mensagem: err.status ? err.message : "Erro ao criar matéria(s)"
        })
    }
}

export async function putMateriaController(req, res) {
    try {

        const materiaId = req.params.id
        const { nome, descricao } = req.body

        const materiaAtualizada = await putMateriaService(
            materiaId, nome, descricao, req.usuario
        )

        return res.status(200).json({
            mensagem: "Matéria atualizada com sucesso",
            materia: materiaAtualizada
        })

    } catch (err) {
        console.log(err)
        return res.status(err.status || 500).json({
            mensagem: err.status ? err.message : "Erro ao atualizar matéria"
        })
    }
}

export async function deleteMateriaController(req, res) {
    try {

        const idDelete = req.params.id;

        await deleteMateriaService(idDelete, req.usuario)

        return res.status(204).send()

    } catch (err) {
        console.log(err)
        return res.status(err.status || 500).json({
            mensagem: err.status ? err.message : "Erro ao deletar matéria"
        })
    }

}