import { 
    criarAtividadeService,
    getAtividadeService,
    putAtividadeService,
    deleteAtividadeService
} from "../Services/atividadesService.js";

export async function getAtividadeController(req, res) {

    try {
        const { materia } = req.query;

        const resultado = await getAtividadeService(materia, req.usuario)

        const resposta = { resultado }

        if (req.usuario.role !== "ALUNO" && materia) {
            resposta.materia = materia;
        }

        return res.status(200).json(resposta)
    } catch (err) {
        console.log(`Erro ao listar atividades: ${err}`)
        return res.status(500).json({
            mensagem: "Erro ao encontrar atividades"
        })
    }

}

export async function criarAtividadeController(req, res) {
    try {
        const { titulo, descricao, data_entrega, materia_id } = req.body;

        const atividadeCriada = await criarAtividadeService(
            titulo,
            descricao,
            data_entrega,
            materia_id,
            req.usuario
        );

        return res.status(201).json({
            mensagem: "Atividade criada com sucesso",
            atividade: atividadeCriada
        });

    } catch (err) {
        return res.status(err.status || 500).json({
            mensagem: err.status ? err.message : "Erro ao criar atividade"
        });
    }
}

export async function putAtividadeController(req, res) {

    try {

        const atividadeId = req.params.id;

        const { titulo, descricao, data_entrega, materia_id } = req.body

        const atividadeAtualizada = await putAtividadeService(
            atividadeId,
            titulo,
            descricao,
            data_entrega,
            materia_id,
            req.usuario
        )

        return res.status(200).json({
            mensagem: "Atividade atualizada",
            atividade: atividadeAtualizada
        })

    } catch (err) {
        console.log(err)

        return res.status(err.status || 500).json({
            mensagem: err.status ? err.message : "Erro ao atualizar atividade"
        })
    }

}

export async function deleteAtividadeController(req, res) {

    try {

        const deleteId = req.params.id;
        
        await deleteAtividadeService(deleteId, req.usuario)

        return res.status(200).json({
            mensagem: "Atividade deletada com sucesso",
        })


    } catch (err) {
        console.log(err)
        return res.status(err.status || 500).json({
            mensagem: err.status ? err.message : "Erro ao deletar atividade"
        })
    }

}