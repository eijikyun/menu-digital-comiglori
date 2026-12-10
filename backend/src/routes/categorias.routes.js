import { Router } from 'express';
import {
    listarCategorias,
    listarTodasLasCategorias,
    crearCategoria,
    actualizarCategoria,
    cambiarEstadoCategoria,
    eliminarCategoria
} from '../controllers/categorias.controller.js';
import { verificarToken } from '../middlewares/verificarToken.js';
import { autorizarRol } from '../middlewares/autorizarRol.js';

const router = Router();
const soloAdministrador = [verificarToken, autorizarRol('Administrador')];

// El menú público solo ve las categorías activas
router.get('/', listarCategorias);

// Pantallas A13 y A14: el Administrador crea, edita, inhabilita y elimina categorías
router.get('/gestion', soloAdministrador, listarTodasLasCategorias);
router.post('/', soloAdministrador, crearCategoria);
router.put('/:id', soloAdministrador, actualizarCategoria);
router.patch('/:id/estado', soloAdministrador, cambiarEstadoCategoria);
router.delete('/:id', soloAdministrador, eliminarCategoria);

export default router;
