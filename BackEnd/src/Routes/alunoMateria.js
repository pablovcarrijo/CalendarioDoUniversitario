import express from 'express'

import { autenticar } from "../Middlewares/authMiddleware.js";
import { autorizarRoles } from "../Middlewares/permissionMiddleware.js";
import {
    getAlunoMateriaAllController,
    getAlunoMateriaByMatriculaController,
    getAlunoMateriaByIdController,
    postAlunoMateriaController,
    deleteAlunoMateriaByMateriaController,
    deleteAlunoMateriaByMatriculaMateriaController
} from "../Controllers/alunoMateriaController.js";

const alunoMateriaRoutes = express.Router();


alunoMateriaRoutes.get('/aluno/:matricula', autenticar, getAlunoMateriaByMatriculaController);

alunoMateriaRoutes.get('/materia/:id', autenticar, getAlunoMateriaByIdController);

alunoMateriaRoutes.get('/minhas', autenticar, autorizarRoles("ALUNO"), getAlunoMateriaAllController);

alunoMateriaRoutes.post('/', autenticar, autorizarRoles("ALUNO", "ADMINISTRADOR"), postAlunoMateriaController);

alunoMateriaRoutes.delete('/:materia_id', autenticar, deleteAlunoMateriaByMateriaController);

alunoMateriaRoutes.delete('/:matricula/:materia_id', autenticar, autorizarRoles("ADMINISTRADOR"), deleteAlunoMateriaByMatriculaMateriaController);

export default alunoMateriaRoutes;