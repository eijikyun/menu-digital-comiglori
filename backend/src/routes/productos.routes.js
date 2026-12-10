import { Router } from 'express';
import {
    listar,
    listarTodos,
    obtener,
    listarCategorias,
    listarImagenesDisponibles,
    crear,
    actualizar,
    cambiarStock,
    cambiarEstado,
    eliminar
} from '../controllers/productos.controller.js';
import { listarAnadidosDeProducto, asignarAnadidos } from '../controllers/anadidos.controller.js';
import { verificarToken } from '../middlewares/verificarToken.js';
import { autorizarRol } from '../middlewares/autorizarRol.js';

const router = Router();
const soloAdministrador = [verificarToken, autorizarRol('Administrador')];

// Consulta pública del menú
router.get('/', listar);
router.get('/categorias', listarCategorias);

// Rutas fijas antes de /:id para que no se confundan con un identificador
router.get('/gestion', soloAdministrador, listarTodos);
router.get('/imagenes', soloAdministrador, listarImagenesDisponibles);
router.get('/:id', obtener);
router.get('/:id/anadidos', listarAnadidosDeProducto);

// Cambios del menú: solo el Administrador
router.post('/', soloAdministrador, crear);
router.put('/:id', soloAdministrador, actualizar);
router.patch('/:id/stock', soloAdministrador, cambiarStock);
router.patch('/:id/estado', soloAdministrador, cambiarEstado);
router.delete('/:id', soloAdministrador, eliminar);
router.put('/:id/anadidos', soloAdministrador, asignarAnadidos);

export default router;
