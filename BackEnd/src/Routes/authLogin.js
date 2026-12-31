import express from 'express';
import {
    postAuthLoginController,
    getAuthLoginController,
    postLogoutController
} from '../Controllers/authLoginController.js';

import { autenticar } from "../Middlewares/authMiddleware.js";

const authLoginRoutes = express.Router();

authLoginRoutes.post('/', postAuthLoginController)

authLoginRoutes.get('/me', autenticar, getAuthLoginController)

authLoginRoutes.post('/logout', postLogoutController)

export default authLoginRoutes;