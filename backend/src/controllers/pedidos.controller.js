import jwt from 'jsonwebtoken';
import { PedidoRepository } from '../repositories/PedidoRepository.js';
import { MesaRepository } from '../repositories/MesaRepository.js';
import { UsuarioRepository } from '../repositories/UsuarioRepository.js';

const pedidos = new PedidoRepository();
const mesas = new MesaRepository();
const usuarios = new UsuarioRepository();

// Reglas de precio iguales a las de la app; el servidor no confía en el precio que envía el navegador
const ANADIDOS = { carne: { precio: 1000, etiqueta: '+Carne' }, queso: { precio: 500, etiqueta: '+Queso' } };
const TIPOS_AREPA = { 'Aliñada': 0, 'Simple': -200 };
const TAMANOS = { 'Pequeño': -300, 'Mediano': 0, 'Grande': 500 };
const COSTO_ENVIO = 2000;
const MAX_PENDIENTES = 3;

/**
 * Calcula el precio unitario y la descripción de las opciones de una línea.
 * @param {object} producto Producto de la base de datos
 * @param {object} opciones Tipo, tamaño y adicionales elegidos (se ignora si no es un objeto)
 * @returns {{precio: number, texto: string|null}} Precio unitario y opciones en texto
 */
function calcularPrecio(producto, opciones) {
    opciones = opciones && typeof opciones === 'object' ? opciones : {};
    let precio = Number(producto.precio);
    const etiquetas = [];
    if (producto.tipo === 'Arepa') {
        const tipo = Object.hasOwn(TIPOS_AREPA, opciones.tipo) ? opciones.tipo : 'Aliñada';
        precio += TIPOS_AREPA[tipo];
        etiquetas.push(tipo);
        const elegidos = Array.isArray(opciones.adicionales) ? opciones.adicionales : [];
        for (const clave of new Set(elegidos)) {
            if (Object.hasOwn(ANADIDOS, clave)) {
                precio += ANADIDOS[clave].precio;
                etiquetas.push(ANADIDOS[clave].etiqueta);
            }
        }
    } else if (producto.tipo === 'Bebida') {
        const tamano = Object.hasOwn(TAMANOS, opciones.tamano) ? opciones.tamano : 'Mediano';
        precio += TAMANOS[tamano];
        etiquetas.push(tamano);
    }
    return { precio, texto: etiquetas.length ? etiquetas.join(', ') : null };
}

/**
 * Lee el usuario del token si la petición trae uno válido; si no, devuelve null.
 * @param {import('express').Request} req Petición
 * @returns {object|null} Datos del token
 */
function usuarioDelToken(req) {
    const encabezado = req.headers.authorization || '';
    if (!encabezado.startsWith('Bearer ')) return null;
    try {
        return jwt.verify(encabezado.slice(7), process.env.JWT_SECRET);
    } catch {
        return null;
    }
}

/**
 * Crea un pedido desde una mesa aprobada o desde la cuenta de un cliente.
 * @param {import('express').Request} req Petición con las líneas y el tipo de pedido
 * @param {import('express').Response} res Respuesta con el número del pedido
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function crearPedido(req, res, next) {
    const datos = req.body || {};
    const lineas = Array.isArray(datos.lineas) ? datos.lineas : [];
    if (lineas.length === 0 || lineas.length > 20) {
        return res.status(400).json({ mensaje: 'El pedido debe tener entre 1 y 20 productos' });
    }
    for (const linea of lineas) {
        if (
            !linea
            || typeof linea !== 'object'
            || !Number.isInteger(linea.cantidad)
            || linea.cantidad < 1
            || linea.cantidad > 20
        ) {
            return res.status(400).json({ mensaje: 'Cada cantidad debe estar entre 1 y 20' });
        }
        if (linea.nota && String(linea.nota).length > 150) {
            return res.status(400).json({ mensaje: 'La nota para cocina tiene máximo 150 caracteres' });
        }
    }

    try {
        const pedido = { costoEnvio: 0, idAtencion: null, idCliente: null, direccion: null, telefono: null };

        // Pedido desde la mesa: el token debe ser de una atención aprobada
        if (datos.tokenMesa) {
            await mesas.vencerSolicitudes();
            const atencion = /^[a-f0-9]{32}$/.test(datos.tokenMesa)
                ? await mesas.buscarAtencion(datos.tokenMesa)
                : null;
            if (!atencion || atencion.estado !== 'Aprobada') {
                return res.status(403).json({ mensaje: 'Tu mesa no está abierta. Escanea el QR de nuevo.' });
            }
            const nombre = String(datos.nombre ?? '').trim();
            if (nombre.length < 2 || nombre.length > 60) {
                return res.status(400).json({ mensaje: 'Escribe tu nombre para entregarte el pedido' });
            }
            Object.assign(pedido, { tipo: 'Mesa', idAtencion: atencion.id_atencion, nombre });
        } else {
            // Pedido a domicilio o para recoger: requiere la cuenta del cliente
            const sesion = usuarioDelToken(req);
            if (!sesion || sesion.rol !== 'Cliente') {
                return res.status(401).json({ mensaje: 'Inicia sesión o escanea el QR de tu mesa para pedir' });
            }
            const cliente = await usuarios.buscarPorId(sesion.id);
            if (!cliente) {
                return res.status(401).json({ mensaje: 'Inicia sesión de nuevo' });
            }
            const tipo = datos.tipo === 'Domicilio' ? 'Domicilio' : 'Recoger';
            const direccion = String(datos.direccion ?? '').trim();
            if (tipo === 'Domicilio' && (direccion.length < 5 || direccion.length > 200)) {
                return res.status(400).json({ mensaje: 'Escribe la dirección completa para el domicilio' });
            }
            Object.assign(pedido, {
                tipo,
                idCliente: cliente.id_usuario,
                nombre: `${cliente.nombres} ${cliente.apellidos}`,
                telefono: cliente.telefono,
                direccion: tipo === 'Domicilio' ? direccion : null,
                costoEnvio: tipo === 'Domicilio' ? COSTO_ENVIO : 0
            });
        }

        // Límite de pedidos pendientes para frenar el abuso
        const campo = pedido.idAtencion ? 'id_atencion' : 'id_cliente';
        const pendientes = await pedidos.contarPendientes(campo, pedido.idAtencion ?? pedido.idCliente);
        if (pendientes >= MAX_PENDIENTES) {
            return res.status(429).json({ mensaje: 'Ya tienes 3 pedidos esperando. Espera a que Ventas los revise.' });
        }

        // Precios y existencias desde la base de datos
        const ids = [...new Set(lineas.map(l => Number(l.idProducto)))];
        const productos = await pedidos.buscarProductos(ids);
        const calculadas = [];
        for (const linea of lineas) {
            const producto = productos.find(p => p.id_producto === Number(linea.idProducto));
            if (!producto) return res.status(400).json({ mensaje: 'Uno de los productos ya no está disponible' });
            const pedidoDelProducto = lineas.filter(l => Number(l.idProducto) === producto.id_producto)
                .reduce((suma, l) => suma + l.cantidad, 0);
            if (pedidoDelProducto > producto.stock) {
                return res.status(409).json({ mensaje: `No hay suficiente ${producto.nombre_producto}` });
            }
            const { precio, texto } = calcularPrecio(producto, linea.opciones);
            calculadas.push({
                idProducto: producto.id_producto,
                cantidad: linea.cantidad,
                precioUnitario: precio,
                subtotal: precio * linea.cantidad,
                opciones: texto,
                nota: linea.nota ? String(linea.nota).trim() : null
            });
        }
        pedido.lineas = calculadas;
        pedido.total = calculadas.reduce((suma, l) => suma + l.subtotal, 0) + pedido.costoEnvio;

        const numero = await pedidos.crear(pedido);
        res.status(201).json({
            numero,
            total: pedido.total,
            mensaje: 'Pedido enviado. Ventas lo revisará en un momento.'
        });
    } catch (error) {
        next(error);
    }
}

/**
 * Lista pedidos por estado para Ventas o Cocina.
 * @param {import('express').Request} req Petición con ?estado=Pendiente,Listo
 * @param {import('express').Response} res Respuesta con los pedidos
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function listarPedidos(req, res, next) {
    const validos = ['Pendiente', 'En preparacion', 'Listo', 'Entregado', 'Rechazado'];
    const estados = String(req.query.estado ?? 'Pendiente').split(',').filter(e => validos.includes(e));
    if (estados.length === 0) return res.status(400).json({ mensaje: 'Estado no válido' });
    try {
        res.json({ pedidos: await pedidos.listarPorEstado(estados, req.usuario.rol) });
    } catch (error) {
        next(error);
    }
}

// Cambios de estado permitidos y el rol que puede hacer cada uno
const ACCIONES = {
    aceptar: { desde: 'Pendiente', hacia: 'En preparacion', roles: ['Ventas', 'Administrador'] },
    rechazar: { desde: 'Pendiente', hacia: 'Rechazado', roles: ['Ventas', 'Administrador'] },
    listo: { desde: 'En preparacion', hacia: 'Listo', roles: ['Cocina', 'Administrador'] },
    entregar: { desde: 'Listo', hacia: 'Entregado', roles: ['Ventas', 'Administrador'] }
};

/**
 * Cambia el estado de un pedido según la acción y el rol del usuario.
 * @param {import('express').Request} req Petición con el número y la acción
 * @param {import('express').Response} res Respuesta con el resultado
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function cambiarEstadoPedido(req, res, next) {
    const id = Number(req.params.id);
    const accion = ACCIONES[req.body?.accion];
    if (!Number.isInteger(id) || id <= 0 || !accion) {
        return res.status(400).json({ mensaje: 'Pedido o acción no válidos' });
    }
    if (!accion.roles.includes(req.usuario.rol)) {
        return res.status(403).json({ mensaje: 'No tienes permiso para esta acción' });
    }
    try {
        const cambiado = await pedidos.cambiarEstado(id, accion.desde, accion.hacia, req.usuario.id);
        if (!cambiado) return res.status(409).json({ mensaje: 'El pedido ya cambió de estado' });
        const textos = {
            'En preparacion': 'enviado a cocina',
            Rechazado: 'rechazado',
            Listo: 'listo para entregar',
            Entregado: 'entregado'
        };
        res.json({ mensaje: `Pedido ${id} ${textos[accion.hacia]}` });
    } catch (error) {
        if (error.code === 'ER_CHECK_CONSTRAINT_VIOLATED') {
            return res.status(409).json({ mensaje: 'No hay existencias suficientes para preparar este pedido' });
        }
        next(error);
    }
}
