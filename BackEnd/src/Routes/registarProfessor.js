import express from "express"
import { postRegistrarProfessorController } from "../Controllers/registrarProfessorController.js"; 

const usersRoutesProfessor = express.Router();

usersRoutesProfessor.post('/professor', postRegistrarProfessorController);

export default usersRoutesProfessor;