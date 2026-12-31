import { postRegistrarAlunoService } from "../Services/registrarAlunoService.js";

export async function postRegistrarAlunoController(req, res) {
    try {
        const { nome, email, matricula, senha } = req.body

        const response = await postRegistrarAlunoService(nome, email, matricula, senha)

        return res.status(201).json({
            mensagem: "Aluno criado com sucesso!",
            usuario: response
        })

    } catch (err) {
        console.log(err);

        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao criar aluno"
        });
    }
}