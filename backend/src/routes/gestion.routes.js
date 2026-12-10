import { Router } from 'express';
import {
    mostrarIngreso,
    procesarIngreso,
    salir,
    mostrarLista,
    mostrarNuevo,
    procesarNuevo,
    mostrarEditar,
    procesarEditar,
    procesarStock,
    procesarEstado,
    procesarEliminar
} from '../controllers/gestion.controller.js';
import { verificarCookie } from '../middlewares/verificarCookie.js';
import { limiteIngreso } from '../middlewares/limites.js';

const router = Router();

// Ingreso del Administrador: GET muestra el formulario y POST lo procesa
router.get('/ingreso', mostrarIngreso);
router.post('/ingreso', limiteIngreso, procesarIngreso);

// Desde aquí todas las páginas piden la cookie de sesión del Administrador
router.use(verificarCookie);
router.post('/salir', salir);

router.get('/', (req, res) => res.redirect(303, '/gestion/productos'));
router.get('/productos', mostrarLista);
router.get('/productos/nuevo', mostrarNuevo);
router.post('/productos', procesarNuevo);
router.get('/productos/:id/editar', mostrarEditar);
router.post('/productos/:id/editar', procesarEditar);

// Los formularios HTML solo envían GET y POST, por eso cada acción tiene su propia dirección
router.post('/productos/:id/stock', procesarStock);
router.post('/productos/:id/estado', procesarEstado);
router.post('/productos/:id/eliminar', procesarEliminar);

export default router;
