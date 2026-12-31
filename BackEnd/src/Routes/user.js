import express from 'express'

import { UserRepository } from "../Repository/userRepository.js";
import { autenticar } from "../Middlewares/authMiddleware.js"
import { autorizarRoles } from '../Middlewares/permissionMiddleware.js';
import {
    getAllUsersController,
    getUserByMatriculaController,
    putUserController,
    deleteUserByBodyController,
    deleteUserByIdController
} from '../Controllers/userController.js';

const usersRoutes = express.Router();

usersRoutes.get('/', getAllUsersController)

usersRoutes.get('/:matricula', getUserByMatriculaController)

usersRoutes.put("/", autenticar, putUserController)

usersRoutes.delete("/", autenticar, deleteUserByBodyController)

usersRoutes.delete("/:matricula", autenticar, autorizarRoles("ADMINISTRADOR"), deleteUserByIdController)


export default usersRoutes;