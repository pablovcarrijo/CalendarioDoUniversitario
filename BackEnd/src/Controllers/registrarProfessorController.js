import { postRegistrarProfessorService } from "../Services/registrarProfessorService.js";

export async function postRegistrarProfessorController(req, res) {
    try {
        const { nome, email, matricula, senha } = req.body;

        const response = await postRegistrarProfessorService(nome, email, matricula, senha)

        return res.status(201).json({
            mensagem: "Professor criado com sucesso!",
            usuario: response
        })
    } catch (err) {
        console.log(err);

        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao criar professor"
        });
    }
}