import jwt from 'jsonwebtoken';
import { PedidoRepository } from '../repositories/PedidoRepository.js';
import { MesaRepository } from '../repositories/MesaRepository.js';
import { UsuarioRepository } from '../repositories/UsuarioRepository.js';
import { aCentavos } from '../validaciones/dinero.js';
import { aEntero } from '../validaciones/producto.validacion.js';

const pedidos = new PedidoRepository();
const mesas = new MesaRepository();
const usuarios = new UsuarioRepository();

// Reglas de precio iguales a las de la app; el servidor no confía en el precio que envía el navegador
// Los añadidos y su precio salen de la base de datos, según lo que el Administrador asignó a cada producto
const TIPOS_AREPA = { Aliñada: 0, Simple: -200 };
const TAMANOS = { Pequeño: -300, Mediano: 0, Grande: 500 };
const COSTO_ENVIO = 2000;
const MAX_ANADIDO = 5;
const MAX_PENDIENTES = 3;

const TOKEN_MESA = /^[a-f0-9]{32}$/;

/**
 * Crea el rechazo que un paso de validación le devuelve al controlador.
 * @param {number} estado Código HTTP de la respuesta
 * @param {string} mensaje Mensaje para el cliente
 * @returns {{estado: number, mensaje: string}} Rechazo con su código y su mensaje
 */
function crearRechazo(estado, mensaje) {
    return { estado, mensaje };
}

/**
 * Responde con el código y el mensaje de un rechazo.
 * @param {import('express').Response} res Respuesta de Express
 * @param {{estado: number, mensaje: string}} rechazo Rechazo creado por un paso de validación
 * @returns {import('express').Response} La respuesta ya enviada
 */
function responderRechazo(res, rechazo) {
    return res.status(rechazo.estado).json({ mensaje: rechazo.mensaje });
}

/**
 * Deja las opciones como un objeto, aunque el navegador haya enviado otra cosa.
 * @param {unknown} opciones Opciones que llegaron en la línea
 * @returns {object} Las mismas opciones si son un objeto, o un objeto vacío
 */
function leerOpciones(opciones) {
    return opciones && typeof opciones === 'object' ? opciones : {};
}

/**
 * Busca un añadido del producto por su identificador o por su nombre en minúsculas, por ejemplo 7 o 'carne'.
 * @param {object[]} anadidos Añadidos activos del producto
 * @param {string} clave Clave que envió el navegador
 * @returns {object|undefined} El añadido, o undefined si el producto no lo tiene
 */
function buscarAnadido(anadidos, clave) {
    const texto = String(clave).trim().toLowerCase();
    return anadidos.find(a => String(a.id_anadido) === texto || a.nombre_anadido.toLowerCase() === texto);
}

/**
 * Lee cuántas veces se pidió cada añadido. Una lista vale uno de cada uno; un objeto trae las cantidades.
 * Se ignoran los añadidos que el producto no tiene.
 * @param {object[]} anadidos Añadidos activos del producto
 * @param {unknown} adicionales Lista de claves, u objeto clave: cantidad
 * @returns {[object, number][]} Añadidos del producto con su cantidad, de 1 a 5
 */
function leerAdicionales(anadidos, adicionales) {
    let pares = [];
    if (Array.isArray(adicionales)) pares = [...new Set(adicionales)].map(clave => [clave, 1]);
    else if (adicionales && typeof adicionales === 'object') pares = Object.entries(adicionales);
    const elegidos = new Map();
    for (const [clave, cantidad] of pares) {
        const anadido = buscarAnadido(anadidos, clave);
        if (anadido && Number.isInteger(cantidad) && cantidad >= 1 && cantidad <= MAX_ANADIDO) {
            elegidos.set(anadido.id_anadido, [anadido, cantidad]);
        }
    }
    return [...elegidos.values()];
}

/**
 * Suma al precio los añadidos elegidos y agrega sus etiquetas, por ejemplo +Carne x2.
 * @param {{precio: number, etiquetas: string[]}} resultado Precio en centavos y etiquetas hasta ahora
 * @param {object[]} anadidos Añadidos activos del producto
 * @param {unknown} adicionales Añadidos que eligió el cliente
 * @returns {{precio: number, etiquetas: string[]}} Precio con los añadidos y sus etiquetas
 */
function aplicarAnadidos(resultado, anadidos, adicionales) {
    let { precio } = resultado;
    const etiquetas = [...resultado.etiquetas];
    for (const [anadido, cantidad] of leerAdicionales(anadidos, adicionales)) {
        precio += aCentavos(anadido.precio) * cantidad;
        const etiqueta = `+${anadido.nombre_anadido}`;
        etiquetas.push(cantidad > 1 ? `${etiqueta} x${cantidad}` : etiqueta);
    }
    return { precio, etiquetas };
}

/**
 * Aplica a una arepa el tipo elegido: Aliñada, o Simple con descuento.
 * @param {number} precio Precio base de la arepa en centavos
 * @param {object} opciones Opciones de la línea con el tipo
 * @returns {{precio: number, etiquetas: string[]}} Precio con el tipo y su etiqueta
 */
function aplicarTipoDeArepa(precio, opciones) {
    const tipo = Object.hasOwn(TIPOS_AREPA, opciones.tipo) ? opciones.tipo : 'Aliñada';
    return { precio: precio + TIPOS_AREPA[tipo] * 100, etiquetas: [tipo] };
}

/**
 * Aplica a una bebida el tamaño elegido, o Mediano si no es uno conocido.
 * @param {number} precio Precio base de la bebida en centavos
 * @param {object} opciones Opciones de la línea con el tamaño
 * @returns {{precio: number, etiquetas: string[]}} Precio con el tamaño y su etiqueta
 */
function aplicarTamanoDeBebida(precio, opciones) {
    const tamano = Object.hasOwn(TAMANOS, opciones.tamano) ? opciones.tamano : 'Mediano';
    return { precio: precio + TAMANOS[tamano] * 100, etiquetas: [tamano] };
}

/**
 * Calcula el precio unitario y la descripción de las opciones de una línea.
 * @param {object} producto Producto de la base de datos con sus añadidos
 * @param {object} opciones Tipo, tamaño y adicionales elegidos (se ignora si no es un objeto)
 * @returns {{precio: number, texto: string|null}} Precio unitario en pesos y opciones en texto
 */
function calcularPrecio(producto, opciones) {
    const elegidas = leerOpciones(opciones);
    const base = aCentavos(producto.precio);
    let resultado = { precio: base, etiquetas: [] };
    if (producto.tipo === 'Arepa') {
        resultado = aplicarTipoDeArepa(base, elegidas);
    } else if (producto.tipo === 'Bebida') {
        resultado = aplicarTamanoDeBebida(base, elegidas);
    }
    const { precio, etiquetas } = aplicarAnadidos(resultado, producto.anadidos ?? [], elegidas.adicionales);
    return { precio: precio / 100, texto: etiquetas.length ? etiquetas.join(', ') : null };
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
 * Comprueba que la línea sea un objeto con una cantidad entera entre 1 y 20.
 * @param {unknown} linea Línea del pedido
 * @returns {boolean} true si la cantidad es válida
 */
function tieneCantidadValida(linea) {
    return (
        Boolean(linea) &&
        typeof linea === 'object' &&
        Number.isInteger(linea.cantidad) &&
        linea.cantidad >= 1 &&
        linea.cantidad <= 20
    );
}

/**
 * Valida la cantidad y la nota de una línea del pedido.
 * @param {unknown} linea Línea del pedido
 * @returns {{estado: number, mensaje: string}|null} El rechazo, o null si la línea es válida
 */
function validarLinea(linea) {
    if (!tieneCantidadValida(linea)) return crearRechazo(400, 'Cada cantidad debe estar entre 1 y 20');
    if (linea.nota && String(linea.nota).length > 150) {
        return crearRechazo(400, 'La nota para cocina tiene máximo 150 caracteres');
    }
    return null;
}

/**
 * Valida cuántas líneas trae el pedido y cada una de ellas, en orden.
 * @param {object[]} lineas Líneas del pedido
 * @returns {{estado: number, mensaje: string}|null} El primer rechazo, o null si todas son válidas
 */
function validarLineas(lineas) {
    if (lineas.length === 0 || lineas.length > 20) {
        return crearRechazo(400, 'El pedido debe tener entre 1 y 20 productos');
    }
    for (const linea of lineas) {
        const rechazo = validarLinea(linea);
        if (rechazo) return rechazo;
    }
    return null;
}

/**
 * Crea los datos iniciales de un pedido, sin mesa, cliente, dirección ni envío.
 * @returns {object} Pedido base que cada tipo de pedido completa
 */
function crearPedidoBase() {
    return { costoEnvio: 0, idAtencion: null, idCliente: null, direccion: null, telefono: null };
}

/**
 * Busca la atención de un token de mesa y devuelve null si no existe o no está aprobada.
 * @param {string} tokenMesa Token que envía el celular de la mesa
 * @returns {Promise<object|null>} La atención aprobada, o null
 */
async function buscarAtencionAprobada(tokenMesa) {
    await mesas.vencerSolicitudes();
    const atencion = TOKEN_MESA.test(tokenMesa) ? await mesas.buscarAtencion(tokenMesa) : null;
    return atencion && atencion.estado === 'Aprobada' ? atencion : null;
}

/**
 * Prepara el pedido de una mesa abierta con el nombre de quien lo pide.
 * @param {object} datos Cuerpo de la petición con el token de la mesa y el nombre
 * @returns {Promise<{pedido?: object, rechazo?: {estado: number, mensaje: string}}>} El pedido o el rechazo
 */
async function prepararPedidoDeMesa(datos) {
    const atencion = await buscarAtencionAprobada(datos.tokenMesa);
    if (!atencion) {
        return { rechazo: crearRechazo(403, 'Tu mesa no está abierta. Escanea el QR de nuevo.') };
    }
    const nombre = String(datos.nombre ?? '').trim();
    if (nombre.length < 2 || nombre.length > 60) {
        return { rechazo: crearRechazo(400, 'Escribe tu nombre para entregarte el pedido') };
    }
    return { pedido: { ...crearPedidoBase(), tipo: 'Mesa', idAtencion: atencion.id_atencion, nombre } };
}

/**
 * Busca al cliente dueño de la sesión de la petición.
 * @param {import('express').Request} req Petición con el token en el encabezado Authorization
 * @returns {Promise<{cliente?: object, rechazo?: {estado: number, mensaje: string}}>} El cliente o el rechazo
 */
async function buscarClienteDeLaSesion(req) {
    const sesion = usuarioDelToken(req);
    if (!sesion || sesion.rol !== 'Cliente') {
        return { rechazo: crearRechazo(401, 'Inicia sesión o escanea el QR de tu mesa para pedir') };
    }
    const cliente = await usuarios.buscarPorId(sesion.id);
    if (!cliente) return { rechazo: crearRechazo(401, 'Inicia sesión de nuevo') };
    return { cliente };
}

/**
 * Lee si el pedido es a domicilio o para recoger y valida la dirección del domicilio.
 * @param {object} datos Cuerpo de la petición con el tipo y la dirección
 * @returns {{tipo?: string, direccion?: string, rechazo?: {estado: number, mensaje: string}}} La entrega o el rechazo
 */
function leerEntrega(datos) {
    const tipo = datos.tipo === 'Domicilio' ? 'Domicilio' : 'Recoger';
    const direccion = String(datos.direccion ?? '').trim();
    if (tipo === 'Domicilio' && (direccion.length < 5 || direccion.length > 200)) {
        return { rechazo: crearRechazo(400, 'Escribe la dirección completa para el domicilio') };
    }
    return { tipo, direccion };
}

/**
 * Prepara el pedido a domicilio o para recoger de un cliente con sesión.
 * @param {import('express').Request} req Petición con la sesión del cliente
 * @param {object} datos Cuerpo de la petición con el tipo y la dirección
 * @returns {Promise<{pedido?: object, rechazo?: {estado: number, mensaje: string}}>} El pedido o el rechazo
 */
async function prepararPedidoDeCliente(req, datos) {
    const sesion = await buscarClienteDeLaSesion(req);
    if (sesion.rechazo) return sesion;
    const entrega = leerEntrega(datos);
    if (entrega.rechazo) return entrega;
    const { cliente } = sesion;
    const domicilio = entrega.tipo === 'Domicilio';
    return {
        pedido: {
            ...crearPedidoBase(),
            tipo: entrega.tipo,
            idCliente: cliente.id_usuario,
            nombre: `${cliente.nombres} ${cliente.apellidos}`,
            telefono: cliente.telefono,
            direccion: domicilio ? entrega.direccion : null,
            costoEnvio: domicilio ? COSTO_ENVIO : 0
        }
    };
}

/**
 * Comprueba que la mesa o el cliente no tenga ya el máximo de pedidos pendientes.
 * @param {object} pedido Pedido preparado, con su atención o su cliente
 * @returns {Promise<{estado: number, mensaje: string}|null>} El rechazo, o null si todavía puede pedir
 */
async function comprobarLimitePendientes(pedido) {
    const campo = pedido.idAtencion ? 'id_atencion' : 'id_cliente';
    const pendientes = await pedidos.contarPendientes(campo, pedido.idAtencion ?? pedido.idCliente);
    if (pendientes < MAX_PENDIENTES) return null;
    return crearRechazo(429, 'Ya tienes 3 pedidos esperando. Espera a que Ventas los revise.');
}

/**
 * Suma las cantidades de todas las líneas que piden el mismo producto.
 * @param {object[]} lineas Líneas del pedido
 * @param {number} idProducto Identificador del producto
 * @returns {number} Unidades pedidas de ese producto
 */
function sumarCantidadDelProducto(lineas, idProducto) {
    return lineas.filter(l => Number(l.idProducto) === idProducto).reduce((suma, l) => suma + l.cantidad, 0);
}

/**
 * Calcula una línea con el precio de la base de datos y comprueba el producto y el stock.
 * @param {object} linea Línea del pedido
 * @param {object[]} lineas Todas las líneas del pedido
 * @param {object[]} productos Productos activos encontrados en la base de datos
 * @returns {{calculada?: object, rechazo?: {estado: number, mensaje: string}}} La línea calculada o el rechazo
 */
function calcularLinea(linea, lineas, productos) {
    const producto = productos.find(p => p.id_producto === Number(linea.idProducto));
    if (!producto) return { rechazo: crearRechazo(400, 'Uno de los productos ya no está disponible') };
    if (sumarCantidadDelProducto(lineas, producto.id_producto) > producto.stock) {
        return { rechazo: crearRechazo(409, `No hay suficiente ${producto.nombre_producto}`) };
    }
    const { precio, texto } = calcularPrecio(producto, linea.opciones);
    const calculada = {
        idProducto: producto.id_producto,
        cantidad: linea.cantidad,
        precioUnitario: precio,
        subtotal: precio * linea.cantidad,
        opciones: texto,
        nota: linea.nota ? String(linea.nota).trim() : null
    };
    return { calculada };
}

/**
 * Calcula todas las líneas del pedido con los precios y las existencias de la base de datos.
 * @param {object[]} lineas Líneas del pedido
 * @returns {Promise<{calculadas?: object[], rechazo?: {estado: number, mensaje: string}}>} Las líneas o el rechazo
 */
async function calcularLineas(lineas) {
    const ids = [...new Set(lineas.map(l => Number(l.idProducto)))];
    const productos = await pedidos.buscarProductos(ids);
    const calculadas = [];
    for (const linea of lineas) {
        const resultado = calcularLinea(linea, lineas, productos);
        if (resultado.rechazo) return resultado;
        calculadas.push(resultado.calculada);
    }
    return { calculadas };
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
    const rechazoLineas = validarLineas(lineas);
    if (rechazoLineas) return responderRechazo(res, rechazoLineas);

    try {
        // Pedido desde la mesa con el token de una atención aprobada, o desde la cuenta del cliente
        const preparado = datos.tokenMesa
            ? await prepararPedidoDeMesa(datos)
            : await prepararPedidoDeCliente(req, datos);
        if (preparado.rechazo) return responderRechazo(res, preparado.rechazo);
        const { pedido } = preparado;

        const rechazoLimite = await comprobarLimitePendientes(pedido);
        if (rechazoLimite) return responderRechazo(res, rechazoLimite);

        const calculo = await calcularLineas(lineas);
        if (calculo.rechazo) return responderRechazo(res, calculo.rechazo);
        pedido.lineas = calculo.calculadas;
        pedido.total = calculo.calculadas.reduce((suma, l) => suma + l.subtotal, 0) + pedido.costoEnvio;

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
    const estados = String(req.query.estado ?? 'Pendiente')
        .split(',')
        .filter(e => validos.includes(e));
    if (estados.length === 0) return res.status(400).json({ mensaje: 'Estado no válido' });
    try {
        res.json({ pedidos: await pedidos.listarPorEstado(estados, req.usuario.rol) });
    } catch (error) {
        next(error);
    }
}

// Cambios de estado permitidos y el rol que puede hacer cada uno
// Pasar a preparación no está aquí: se hace al confirmar el pago, con POST /pedidos/:id/pago
const ACCIONES = {
    rechazar: { desde: 'Pendiente', hacia: 'Rechazado', roles: ['Ventas', 'Administrador'] },
    listo: { desde: 'En preparacion', hacia: 'Listo', roles: ['Cocina', 'Administrador'] },
    entregar: { desde: 'Listo', hacia: 'Entregado', roles: ['Ventas', 'Administrador'] }
};

/**
 * Explica por qué la acción no sirve; aceptar ya no existe porque ahora se confirma el pago.
 * @param {unknown} accion Acción que llegó en el cuerpo
 * @returns {string} Mensaje para el personal
 */
function mensajeDeAccionInvalida(accion) {
    return accion === 'aceptar'
        ? 'Para aceptar el pedido confirma el pago en /pedidos/:id/pago'
        : 'Pedido o acción no válidos';
}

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
        return res.status(400).json({ mensaje: mensajeDeAccionInvalida(req.body?.accion) });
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

const METODOS_PAGO = ['Efectivo', 'Tarjeta', 'Transferencia', 'Nequi'];

/**
 * Lee el identificador del pedido de la ruta.
 * @param {import('express').Request} req Petición con el parámetro id
 * @returns {number|null} El número del pedido, o null si no es un entero positivo
 */
function leerIdPedido(req) {
    const id = Number(req.params.id);
    return Number.isInteger(id) && id > 0 ? id : null;
}

/**
 * Valida el método de pago y, en efectivo, el valor que entregó el cliente.
 * @param {object} datos Cuerpo con metodoPago y valorRecibido
 * @returns {{pago?: {metodo: string, recibido: (string|null)}, rechazo?: {estado: number, mensaje: string}}}
 *     El pago listo para guardar, o el rechazo
 */
function leerPago(datos) {
    const metodo = datos.metodoPago;
    if (!METODOS_PAGO.includes(metodo)) {
        return { rechazo: crearRechazo(400, 'El método de pago debe ser Efectivo, Tarjeta, Transferencia o Nequi') };
    }
    if (metodo !== 'Efectivo') return { pago: { metodo, recibido: null } };
    const recibido = aEntero(datos.valorRecibido);
    if (Number.isNaN(recibido) || recibido <= 0 || recibido > 10000000) {
        return { rechazo: crearRechazo(400, 'Escribe el valor recibido en efectivo, en pesos enteros') };
    }
    return { pago: { metodo, recibido: `${recibido}.00` } };
}

/**
 * Da forma al comprobante que ven Ventas y el cliente, sin los datos internos para revisar permisos.
 * @param {object} fila Comprobante con el pedido y sus líneas
 * @returns {object} Comprobante listo para enviar en JSON
 */
function formatearComprobante(fila) {
    return {
        numero: fila.numero_comprobante,
        fecha: fila.fecha_emision,
        metodoPago: fila.metodo_pago,
        total: fila.monto_total,
        valorRecibido: fila.valor_recibido,
        cambio: fila.cambio,
        atendio: fila.atendio,
        pedido: {
            numero: fila.id_pedido,
            tipo: fila.tipo_pedido,
            mesa: fila.mesa,
            cliente: fila.nombre_cliente,
            direccion: fila.direccion_entrega,
            costoEnvio: fila.costo_envio,
            estado: fila.estado,
            lineas: fila.lineas
        }
    };
}

/**
 * Ventas confirma el pago de un pedido pendiente: nace el comprobante y el pedido pasa a cocina.
 * Ejemplo: POST /api/v1/pedidos/12/pago con { "metodoPago": "Efectivo", "valorRecibido": 20000 }
 * @param {import('express').Request} req Petición con el número del pedido y el pago
 * @param {import('express').Response} res Respuesta con el comprobante
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function confirmarPago(req, res, next) {
    const id = leerIdPedido(req);
    if (!id) return res.status(400).json({ mensaje: 'El número del pedido no es válido' });
    const lectura = leerPago(req.body || {});
    if (lectura.rechazo) return responderRechazo(res, lectura.rechazo);
    try {
        const resultado = await pedidos.confirmarPago(id, lectura.pago, req.usuario.id);
        const rechazos = {
            'no-existe': crearRechazo(404, 'El pedido no existe'),
            'no-pendiente': crearRechazo(409, 'El pedido ya no está pendiente de pago'),
            'recibido-insuficiente': crearRechazo(400, `El valor recibido es menor que el total de ${resultado.total}`)
        };
        if (resultado.estado !== 'ok') return responderRechazo(res, rechazos[resultado.estado]);
        res.status(201).json({
            mensaje: `Pago confirmado. Pedido ${id} enviado a cocina`,
            comprobante: formatearComprobante(resultado.comprobante)
        });
    } catch (error) {
        if (error.code === 'ER_CHECK_CONSTRAINT_VIOLATED') {
            return res.status(409).json({ mensaje: 'No hay existencias suficientes para preparar este pedido' });
        }
        next(error);
    }
}

/**
 * Revisa si quien pide el comprobante puede verlo: Ventas, el Administrador, el cliente dueño
 * o el celular de la mesa con su token en el encabezado X-Token-Mesa.
 * @param {import('express').Request} req Petición con su sesión o el token de la mesa
 * @param {object} fila Comprobante con el cliente y el token de la mesa del pedido
 * @returns {boolean} true si puede verlo
 */
function puedeVerComprobante(req, fila) {
    const sesion = usuarioDelToken(req);
    if (sesion && ['Ventas', 'Administrador'].includes(sesion.rol)) return true;
    if (sesion && sesion.rol === 'Cliente') return sesion.id === fila.id_cliente;
    const tokenMesa = String(req.headers['x-token-mesa'] ?? '');
    return Boolean(fila.token_mesa) && TOKEN_MESA.test(tokenMesa) && tokenMesa === fila.token_mesa;
}

/**
 * Muestra el comprobante de venta de un pedido ya pagado.
 * @param {import('express').Request} req Petición con el número del pedido
 * @param {import('express').Response} res Respuesta con el comprobante
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function consultarComprobante(req, res, next) {
    const id = leerIdPedido(req);
    if (!id) return res.status(400).json({ mensaje: 'El número del pedido no es válido' });
    try {
        const fila = await pedidos.buscarComprobante(id);
        if (!fila) {
            const existe = await pedidos.existe(id);
            return res.status(404).json({
                mensaje: existe ? 'Este pedido todavía no tiene comprobante' : 'El pedido no existe'
            });
        }
        if (!puedeVerComprobante(req, fila)) {
            return res.status(403).json({ mensaje: 'No puedes ver el comprobante de este pedido' });
        }
        res.json({ comprobante: formatearComprobante(fila) });
    } catch (error) {
        next(error);
    }
}
