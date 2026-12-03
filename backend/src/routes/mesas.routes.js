import { Router } from 'express';
import {
    solicitarMesa,
    consultarAtencion,
    unirseAMesa,
    listarMesas,
    aprobarMesa,
    rechazarMesa,
    liberarMesa,
    bloquearMesa
} from '../controllers/mesas.controller.js';
import { verificarToken } from '../middlewares/verificarToken.js';
import { autorizarRol } from '../middlewares/autorizarRol.js';
import { limiteMesas } from '../middlewares/limites.js';

const router = Router();
const personal = [verificarToken, autorizarRol('Ventas', 'Administrador')];

// Rutas del personal de ventas
router.get('/', ...personal, listarMesas);
router.post('/:numero/aprobar', ...personal, aprobarMesa);
router.post('/:numero/rechazar', ...personal, rechazarMesa);
router.post('/:numero/liberar', ...personal, liberarMesa);
router.post('/:numero/bloquear', ...personal, bloquearMesa);

// Rutas del cliente que escanea el QR
router.get('/atencion/:token', consultarAtencion);
router.post('/:codigo/solicitud', limiteMesas, solicitarMesa);
router.post('/:codigo/unirse', limiteMesas, unirseAMesa);

export default router;
