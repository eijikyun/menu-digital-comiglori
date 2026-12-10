import { Router } from 'express';
import {
    crearPedido,
    listarPedidos,
    cambiarEstadoPedido,
    confirmarPago,
    consultarComprobante
} from '../controllers/pedidos.controller.js';
import { verificarToken } from '../middlewares/verificarToken.js';
import { autorizarRol } from '../middlewares/autorizarRol.js';
import { limiteMesas, limitePedidos } from '../middlewares/limites.js';

const router = Router();

// El cliente envía su pedido desde la mesa o con su cuenta; hay un límite por IP y otro por mesa o cuenta
router.post('/', limiteMesas, limitePedidos, crearPedido);

// El personal consulta y avanza los pedidos
router.get('/', verificarToken, autorizarRol('Ventas', 'Cocina', 'Administrador'), listarPedidos);
router.patch('/:id/estado', verificarToken, cambiarEstadoPedido);

// Ventas confirma el pago y nace el comprobante; el cliente, la mesa o el personal lo consultan
router.post('/:id/pago', verificarToken, autorizarRol('Ventas', 'Administrador'), confirmarPago);
router.get('/:id/comprobante', consultarComprobante);

export default router;
