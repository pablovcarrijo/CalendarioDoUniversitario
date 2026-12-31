import { postAuthLoginService } from "../Services/authLoginService.js";

export async function postAuthLoginController(req, res) {
    try {
        const { email, senha } = req.body

        const { token, usuario } = await postAuthLoginService(email, senha)

        res.cookie("token", token, {
            httpOnly: true,
            sameSite: "lax",
            secure: false,
            maxAge: 2 * 60 * 60 * 1000
        })

        return res.status(200).json({
            mensagem: "Login realizado com sucesso",
            token,
            usuario
        })

    } catch (err) {
        console.log(err);

        return res.status(err.status || 500).json({
            mensagem: err.status
                ? err.message
                : "Erro ao fazer login"
        });
    }
}

export async function getAuthLoginController(req, res) {
    return res.status(200).json({
        usuario: req.usuario
    })
}

export async function postLogoutController(req, res) {
    res.clearCookie("token");

    return res.status(200).json({
        mensagem: "Logout realizado com sucesso"
    })
}