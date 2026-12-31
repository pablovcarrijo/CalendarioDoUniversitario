import express from "express"

import { autenticar } from "../Middlewares/authMiddleware.js";
import { autorizarRoles } from "../Middlewares/permissionMiddleware.js";
import {
    criarAtividadeController, getAtividadeController,
    putAtividadeController, deleteAtividadeController
} from "../Controllers/atividadesController.js";

const atividadeRoutes = express.Router();

atividadeRoutes.get('/', autenticar, getAtividadeController);

atividadeRoutes.post('/', autenticar, autorizarRoles("PROFESSOR", "ADMINISTRADOR"), criarAtividadeController)

atividadeRoutes.put('/:id', autenticar, autorizarRoles("PROFESSOR", "ADMINISTRADOR"), putAtividadeController);

atividadeRoutes.delete('/:id', autenticar, autorizarRoles("PROFESSOR", "ADMINISTRADOR"), deleteAtividadeController);

export default atividadeRoutes
