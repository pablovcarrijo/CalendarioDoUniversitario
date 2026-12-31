import express from "express"

import { autenticar } from "../Middlewares/authMiddleware.js";
import { autorizarRoles } from "../Middlewares/permissionMiddleware.js";
import {
    getMateriaController,
    postMateriaController,
    postByIdMateriaController,
    deleteMateriaController,
    putMateriaController
} from "../Controllers/materiasController.js";

const materiasRoutes = express.Router();

materiasRoutes.get('/', getMateriaController);

materiasRoutes.post('/', autenticar, autorizarRoles("PROFESSOR", "ADMINISTRADOR"), postMateriaController)

materiasRoutes.post('/:id', autenticar, autorizarRoles("ADMINISTRADOR"), postByIdMateriaController)

materiasRoutes.put("/:id", autenticar, autorizarRoles("PROFESSOR", "ADMINISTRADOR"), putMateriaController)

materiasRoutes.delete("/:id", autenticar, autorizarRoles("PROFESSOR", "ADMINISTRADOR"), deleteMateriaController);

export default materiasRoutes;
