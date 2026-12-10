import { Router } from 'express';
import {
    listarAnadidos,
    crearAnadido,
    actualizarAnadido,
    cambiarEstadoAnadido,
    eliminarAnadido
} from '../controllers/anadidos.controller.js';
import { verificarToken } from '../middlewares/verificarToken.js';
import { autorizarRol } from '../middlewares/autorizarRol.js';

const router = Router();

// Pantalla A14: solo el Administrador maneja la lista de añadidos
router.use(verificarToken, autorizarRol('Administrador'));
router.get('/', listarAnadidos);
router.post('/', crearAnadido);
router.put('/:id', actualizarAnadido);
router.patch('/:id/estado', cambiarEstadoAnadido);
router.delete('/:id', eliminarAnadido);

export default router;
