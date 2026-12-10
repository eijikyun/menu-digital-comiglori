import { Router } from 'express';
import { reporteDeVentas } from '../controllers/reportes.controller.js';
import { verificarToken } from '../middlewares/verificarToken.js';
import { autorizarRol } from '../middlewares/autorizarRol.js';

const router = Router();

// Las cifras de ventas solo las ve el Administrador
router.get('/ventas', verificarToken, autorizarRol('Administrador'), reporteDeVentas);

export default router;
