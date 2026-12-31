import express from "express"

import { postRegistrarAlunoController } from "../Controllers/registrarAlunoController.js";

const usersRoutesAluno = express.Router();

usersRoutesAluno.post('/aluno', postRegistrarAlunoController);

export default usersRoutesAluno;