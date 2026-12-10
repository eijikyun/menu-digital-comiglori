import { Router } from 'express';
import { listarUsuarios, cambiarPassword, cambiarEstadoUsuario } from '../controllers/usuarios.controller.js';
import { verificarToken } from '../middlewares/verificarToken.js';
import { autorizarRol } from '../middlewares/autorizarRol.js';

const router = Router();

// Pantallas A02 y A19 a A21: solo el Administrador ve los usuarios, cambia contraseñas y bloquea
router.use(verificarToken, autorizarRol('Administrador'));
router.get('/', listarUsuarios);
router.patch('/:id/password', cambiarPassword);
router.patch('/:id/estado', cambiarEstadoUsuario);

export default router;
