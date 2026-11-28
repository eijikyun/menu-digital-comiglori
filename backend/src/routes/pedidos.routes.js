import { Router } from 'express';
import { crearPedido, listarPedidos, cambiarEstadoPedido } from '../controllers/pedidos.controller.js';
import { verificarToken } from '../middlewares/verificarToken.js';
import { autorizarRol } from '../middlewares/autorizarRol.js';
import { limiteMesas, limitePedidos } from '../middlewares/limites.js';

const router = Router();

// El cliente envía su pedido desde la mesa o con su cuenta; hay un límite por IP y otro por mesa o cuenta
router.post('/', limiteMesas, limitePedidos, crearPedido);

// El personal consulta y avanza los pedidos
router.get('/', verificarToken, autorizarRol('Ventas', 'Cocina', 'Administrador'), listarPedidos);
router.patch('/:id/estado', verificarToken, cambiarEstadoPedido);

export default router;
