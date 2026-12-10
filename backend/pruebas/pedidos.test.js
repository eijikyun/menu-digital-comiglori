import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { crearApp } from '../src/app.js';
import { ConexionBD } from '../src/config/ConexionBD.js';

// Pruebas de caracterización de la creación de pedidos: fijan los códigos HTTP, los mensajes, los precios y
// los totales actuales. Usan la base real menu_digital_db con usuarios, productos, atenciones y pedidos
// temporales que se borran al terminar. Los productos y los correos temporales empiezan por un prefijo propio.
// Las atenciones de mesa se cuelgan de la mesa 1 sin cambiar el estado de la mesa.

const PREFIJO_PRODUCTO = 'ZZ Caract';
const PREFIJO_CORREO = 'zz.caract.pedidos';
const MENSAJES = {
    lineas: 'El pedido debe tener entre 1 y 20 productos',
    cantidad: 'Cada cantidad debe estar entre 1 y 20',
    nota: 'La nota para cocina tiene máximo 150 caracteres',
    mesaCerrada: 'Tu mesa no está abierta. Escanea el QR de nuevo.',
    nombre: 'Escribe tu nombre para entregarte el pedido',
    sinSesion: 'Inicia sesión o escanea el QR de tu mesa para pedir',
    sesionVencida: 'Inicia sesión de nuevo',
    direccion: 'Escribe la dirección completa para el domicilio',
    limite: 'Ya tienes 3 pedidos esperando. Espera a que Ventas los revise.',
    sinProducto: 'Uno de los productos ya no está disponible',
    enviado: 'Pedido enviado. Ventas lo revisará en un momento.'
};

const db = ConexionBD.obtenerPool();
const sufijo = randomBytes(3).toString('hex');
const claveTemporal = randomBytes(9).toString('hex');

let servidor;
let base;
let contadorIp = 0;
let contadorUsuarios = 0;
let contadorProductos = 0;
let tokenVentas;
const idsUsuarios = [];
const idsAtenciones = [];

/**
 * Borra de la base todo lo que crean estas pruebas, en el orden que piden las llaves foráneas.
 * @returns {Promise<void>}
 */
async function limpiar() {
    // Los comprobantes van primero porque su llave a pedidos no deja borrar el pedido
    await db.execute(
        `DELETE c FROM comprobantes c
         JOIN pedidos p ON p.id_pedido = c.id_pedido
         LEFT JOIN usuarios u ON u.id_usuario = p.id_cliente
         WHERE u.email LIKE ? OR p.id_pedido IN (
            SELECT d.id_pedido FROM detalle_pedidos d
            JOIN productos pr ON pr.id_producto = d.id_producto WHERE pr.nombre_producto LIKE ?)`,
        [`${PREFIJO_CORREO}.%`, `${PREFIJO_PRODUCTO}%`]
    );
    await db.execute(
        `DELETE FROM pedidos WHERE id_pedido IN (
            SELECT d.id_pedido FROM detalle_pedidos d
            JOIN productos p ON p.id_producto = d.id_producto WHERE p.nombre_producto LIKE ?)`,
        [`${PREFIJO_PRODUCTO}%`]
    );
    await db.execute(`DELETE FROM pedidos WHERE id_cliente IN (SELECT id_usuario FROM usuarios WHERE email LIKE ?)`, [
        `${PREFIJO_CORREO}.%`
    ]);
    for (const id of idsAtenciones) {
        await db.execute('DELETE FROM pedidos WHERE id_atencion = ?', [id]);
        await db.execute('DELETE FROM atenciones_mesa WHERE id_atencion = ?', [id]);
    }
    await db.execute('DELETE FROM usuarios WHERE email LIKE ?', [`${PREFIJO_CORREO}.%`]);
    await db.execute('DELETE FROM productos WHERE nombre_producto LIKE ?', [`${PREFIJO_PRODUCTO}%`]);
}

/**
 * Devuelve una IP distinta en cada llamada, para no chocar con los límites de peticiones por IP.
 * @returns {string} Dirección falsa para el encabezado X-Forwarded-For
 */
function ipNueva() {
    contadorIp += 1;
    return `10.30.${contadorIp >> 8}.${contadorIp % 256}`;
}

/**
 * Hace una petición a la API de pruebas.
 * @param {string} metodo POST o PATCH
 * @param {string} ruta Ruta después de /api/v1/pedidos
 * @param {object} [cuerpo] Objeto que se envía como JSON
 * @param {string|null} [token] Token de sesión, o null para ir sin sesión
 * @returns {Promise<{estado: number, datos: object}>}
 */
async function llamar(metodo, ruta, cuerpo, token = null) {
    const encabezados = { 'Content-Type': 'application/json', 'X-Forwarded-For': ipNueva() };
    if (token) encabezados.Authorization = token.startsWith('Bearer') ? token : `Bearer ${token}`;
    const respuesta = await fetch(`${base}/api/v1/pedidos${ruta}`, {
        method: metodo,
        headers: encabezados,
        body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo)
    });
    return { estado: respuesta.status, datos: await respuesta.json().catch(() => ({})) };
}

/**
 * Envía un pedido nuevo.
 * @param {object} [cuerpo] Cuerpo del pedido
 * @param {string|null} [token] Token de sesión
 * @returns {Promise<{estado: number, datos: object}>}
 */
function pedir(cuerpo, token = null) {
    return llamar('POST', '', cuerpo, token);
}

/**
 * Crea un usuario temporal con un rol y devuelve su token de ingreso real.
 * @param {string} rol Nombre del rol
 * @returns {Promise<{token: string, id: number}>}
 */
async function crearUsuario(rol) {
    contadorUsuarios += 1;
    const email = `${PREFIJO_CORREO}.${sufijo}.${contadorUsuarios}@pruebas.local`;
    const hash = await bcrypt.hash(claveTemporal, 4);
    const [r] = await db.execute(
        `INSERT INTO usuarios (nombres, apellidos, email, password_hash, telefono, id_rol)
         SELECT 'Prueba', 'Temporal', ?, ?, '3001234567', id_rol FROM roles WHERE nombre_rol = ?`,
        [email, hash, rol]
    );
    idsUsuarios.push(r.insertId);
    const respuesta = await fetch(`${base}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ipNueva() },
        body: JSON.stringify({ email, password: claveTemporal })
    });
    return { token: (await respuesta.json()).token, id: r.insertId };
}

/**
 * Crea un producto temporal.
 * @param {object} [datos] Datos del producto
 * @param {string} [datos.tipo] Arepa, Bebida o Simple
 * @param {number} [datos.precio] Precio del producto
 * @param {number} [datos.stock] Unidades disponibles
 * @param {number} [datos.activo] 1 si está habilitado, 0 si no
 * @returns {Promise<{id: number, nombre: string}>}
 */
async function crearProducto({ tipo = 'Simple', precio = 2000, stock = 100, activo = 1 } = {}) {
    contadorProductos += 1;
    const nombre = `${PREFIJO_PRODUCTO} ${sufijo} ${contadorProductos}`;
    const [r] = await db.execute(
        `INSERT INTO productos (nombre_producto, tipo, precio, stock, activo, imagen, id_categoria)
         VALUES (?, ?, ?, ?, ?, './assets/productos/arepa-simple.jpg', 1)`,
        [nombre, tipo, precio, stock, activo]
    );
    // Igual que en los datos iniciales, las arepas llevan los añadidos Carne y Queso
    if (tipo === 'Arepa') {
        await db.execute(
            `INSERT INTO producto_anadidos (id_producto, id_anadido)
             SELECT ?, id_anadido FROM anadidos WHERE nombre_anadido IN ('Carne', 'Queso')`,
            [r.insertId]
        );
    }
    return { id: r.insertId, nombre };
}

/**
 * Crea una atención de la mesa 1 sin tocar el estado de la mesa.
 * @param {string} estado Estado de la atención
 * @returns {Promise<{token: string, id: number}>}
 */
async function crearAtencion(estado) {
    const token = randomBytes(16).toString('hex');
    const [r] = await db.execute(
        `INSERT INTO atenciones_mesa (id_mesa, token, estado, respondida_en)
         SELECT id_mesa, ?, ?, NOW() FROM mesas WHERE numero = 1`,
        [token, estado]
    );
    idsAtenciones.push(r.insertId);
    return { token, id: r.insertId };
}

/**
 * Lee el stock de un producto.
 * @param {number} id Identificador del producto
 * @returns {Promise<number>}
 */
async function stockDe(id) {
    const [filas] = await db.execute('SELECT stock FROM productos WHERE id_producto = ?', [id]);
    return filas[0].stock;
}

/**
 * Lee un pedido guardado y su detalle.
 * @param {number} numero Número del pedido
 * @returns {Promise<{pedido: object, lineas: object[]}>}
 */
async function leerPedido(numero) {
    const [pedidos] = await db.execute('SELECT * FROM pedidos WHERE id_pedido = ?', [numero]);
    const [lineas] = await db.execute('SELECT * FROM detalle_pedidos WHERE id_pedido = ? ORDER BY id_detalle', [
        numero
    ]);
    return { pedido: pedidos[0], lineas };
}

/**
 * Cuenta los pedidos de un cliente.
 * @param {number} idCliente Identificador del cliente
 * @returns {Promise<number>}
 */
async function contarPedidosDe(idCliente) {
    const [filas] = await db.execute('SELECT COUNT(*) AS total FROM pedidos WHERE id_cliente = ?', [idCliente]);
    return filas[0].total;
}

before(async () => {
    await limpiar();
    const app = crearApp();
    app.set('trust proxy', 'loopback');
    servidor = app.listen(0);
    base = `http://localhost:${servidor.address().port}`;
    tokenVentas = (await crearUsuario('Ventas')).token;
});

after(async () => {
    await limpiar();
    await new Promise(resolver => servidor.close(resolver));
    await db.end();
});

describe('Pedido, validación de las líneas', () => {
    const lineaValida = { idProducto: 1, cantidad: 1 };

    it('sin cuerpo responde 400', async () => {
        const r = await pedir();
        assert.equal(r.estado, 400);
        assert.equal(r.datos.mensaje, MENSAJES.lineas);
    });

    for (const [descripcion, cuerpo] of [
        ['sin la lista de líneas', {}],
        ['con las líneas que no son una lista', { lineas: 'abc' }],
        ['con una lista vacía', { lineas: [] }],
        ['con 21 líneas', { lineas: Array.from({ length: 21 }, () => lineaValida) }]
    ]) {
        it(`responde 400 ${descripcion}`, async () => {
            const r = await pedir(cuerpo);
            assert.equal(r.estado, 400);
            assert.equal(r.datos.mensaje, MENSAJES.lineas);
        });
    }

    for (const [descripcion, linea] of [
        ['en cero', { idProducto: 1, cantidad: 0 }],
        ['de 21', { idProducto: 1, cantidad: 21 }],
        ['negativa', { idProducto: 1, cantidad: -1 }],
        ['con decimales', { idProducto: 1, cantidad: 1.5 }],
        ['en texto', { idProducto: 1, cantidad: '2' }],
        ['vacía', { idProducto: 1, cantidad: null }],
        ['ausente', { idProducto: 1 }],
        ['en una línea nula', null],
        ['en una línea que es un texto', 'arepa']
    ]) {
        it(`responde 400 con la cantidad ${descripcion}`, async () => {
            const r = await pedir({ lineas: [linea] });
            assert.equal(r.estado, 400);
            assert.equal(r.datos.mensaje, MENSAJES.cantidad);
        });
    }

    it('responde 400 con una nota de 151 caracteres', async () => {
        const r = await pedir({ lineas: [{ ...lineaValida, nota: 'n'.repeat(151) }] });
        assert.equal(r.estado, 400);
        assert.equal(r.datos.mensaje, MENSAJES.nota);
    });

    it('revisa la cantidad antes que la nota de la misma línea', async () => {
        const r = await pedir({ lineas: [{ ...lineaValida, cantidad: 0, nota: 'n'.repeat(151) }] });
        assert.equal(r.datos.mensaje, MENSAJES.cantidad);
    });

    it('revisa las líneas en orden, una por una', async () => {
        const r = await pedir({
            lineas: [
                { ...lineaValida, nota: 'n'.repeat(151) },
                { ...lineaValida, cantidad: 0 }
            ]
        });
        assert.equal(r.datos.mensaje, MENSAJES.nota);
    });

    it('valida las líneas antes de mirar la sesión o el token de la mesa', async () => {
        const sinSesion = await pedir({ lineas: [] });
        assert.equal(sinSesion.estado, 400);
        const conMesa = await pedir({ lineas: [{ ...lineaValida, cantidad: 0 }], tokenMesa: 'abc' });
        assert.equal(conMesa.estado, 400);
        assert.equal(conMesa.datos.mensaje, MENSAJES.cantidad);
    });
});

describe('Pedido, sesión del cliente', () => {
    const cuerpo = { lineas: [{ idProducto: 1, cantidad: 1 }] };

    it('responde 401 al que no tiene sesión ni mesa', async () => {
        const r = await pedir(cuerpo);
        assert.equal(r.estado, 401);
        assert.equal(r.datos.mensaje, MENSAJES.sinSesion);
    });

    it('responde 401 con un token inventado', async () => {
        const r = await pedir(cuerpo, 'token.falso.123');
        assert.equal(r.estado, 401);
        assert.equal(r.datos.mensaje, MENSAJES.sinSesion);
    });

    it('responde 401 con un encabezado que no empieza por Bearer', async () => {
        const encabezados = {
            'Content-Type': 'application/json',
            'X-Forwarded-For': ipNueva(),
            Authorization: tokenVentas
        };
        const respuesta = await fetch(`${base}/api/v1/pedidos`, {
            method: 'POST',
            headers: encabezados,
            body: JSON.stringify(cuerpo)
        });
        assert.equal(respuesta.status, 401);
        assert.equal((await respuesta.json()).mensaje, MENSAJES.sinSesion);
    });

    it('responde 401 si el token es de un usuario que no es Cliente', async () => {
        const r = await pedir(cuerpo, tokenVentas);
        assert.equal(r.estado, 401);
        assert.equal(r.datos.mensaje, MENSAJES.sinSesion);
    });

    it('responde 401 si el cliente del token ya no existe', async () => {
        const token = jwt.sign({ id: 2147483000, rol: 'Cliente' }, process.env.JWT_SECRET, { expiresIn: '5m' });
        const r = await pedir(cuerpo, token);
        assert.equal(r.estado, 401);
        assert.equal(r.datos.mensaje, MENSAJES.sesionVencida);
    });
});

describe('Pedido desde la mesa', () => {
    let producto;

    before(async () => {
        producto = await crearProducto({ precio: 2000, stock: 100 });
    });

    /**
     * Cuerpo de un pedido de mesa.
     * @param {string} tokenMesa Token de la atención
     * @param {object} [cambios] Campos que se quieren cambiar
     * @returns {object}
     */
    function cuerpoMesa(tokenMesa, cambios = {}) {
        return { tokenMesa, nombre: 'Ana', lineas: [{ idProducto: producto.id, cantidad: 2 }], ...cambios };
    }

    for (const [descripcion, token] of [
        ['mal formado', 'abc'],
        ['con mayúsculas', 'A'.repeat(32)],
        ['con letras que no son hexadecimales', 'g'.repeat(32)],
        ['de 33 caracteres', 'a'.repeat(33)],
        ['que no existe', 'a'.repeat(32)]
    ]) {
        it(`responde 403 con un token de mesa ${descripcion}`, async () => {
            const r = await pedir(cuerpoMesa(token));
            assert.equal(r.estado, 403);
            assert.equal(r.datos.mensaje, MENSAJES.mesaCerrada);
        });
    }

    for (const estado of ['Pendiente', 'Rechazada', 'Vencida', 'Cerrada']) {
        it(`responde 403 si la atención está ${estado}`, async () => {
            const atencion = await crearAtencion(estado);
            const r = await pedir(cuerpoMesa(atencion.token));
            assert.equal(r.estado, 403);
            assert.equal(r.datos.mensaje, MENSAJES.mesaCerrada);
        });
    }

    it('con un token de mesa inválido no usa la sesión del cliente', async () => {
        const cliente = await crearUsuario('Cliente');
        const r = await pedir(cuerpoMesa('abc'), cliente.token);
        assert.equal(r.estado, 403);
        assert.equal(r.datos.mensaje, MENSAJES.mesaCerrada);
    });

    for (const [descripcion, nombre] of [
        ['ausente', undefined],
        ['vacío', ''],
        ['solo con espacios', '     '],
        ['de un solo carácter', 'A'],
        ['de más de 60 caracteres', 'A'.repeat(61)]
    ]) {
        it(`responde 400 con el nombre ${descripcion}`, async () => {
            const atencion = await crearAtencion('Aprobada');
            const r = await pedir(cuerpoMesa(atencion.token, { nombre }));
            assert.equal(r.estado, 400);
            assert.equal(r.datos.mensaje, MENSAJES.nombre);
        });
    }

    it('revisa el nombre antes que los productos', async () => {
        const atencion = await crearAtencion('Aprobada');
        const lineas = [{ idProducto: 2147483000, cantidad: 1 }];
        const r = await pedir(cuerpoMesa(atencion.token, { nombre: 'A', lineas }));
        assert.equal(r.estado, 400);
        assert.equal(r.datos.mensaje, MENSAJES.nombre);
    });

    it('crea el pedido de la mesa con el nombre sin espacios sobrantes', async () => {
        const atencion = await crearAtencion('Aprobada');
        const r = await pedir(
            cuerpoMesa(atencion.token, { nombre: '  Ana María  ', tipo: 'Domicilio', direccion: 'Calle 1' })
        );
        assert.equal(r.estado, 201);
        assert.equal(r.datos.total, 4000);
        assert.equal(r.datos.mensaje, MENSAJES.enviado);
        assert.ok(Number.isInteger(r.datos.numero));
        const { pedido, lineas } = await leerPedido(r.datos.numero);
        assert.equal(pedido.tipo_pedido, 'Mesa');
        assert.equal(pedido.id_atencion, atencion.id);
        assert.equal(pedido.id_cliente, null);
        assert.equal(pedido.nombre_cliente, 'Ana María');
        assert.equal(pedido.telefono_cliente, null);
        assert.equal(pedido.direccion_entrega, null);
        assert.equal(pedido.estado, 'Pendiente');
        assert.equal(Number(pedido.costo_envio), 0);
        assert.equal(Number(pedido.total), 4000);
        assert.equal(lineas.length, 1);
    });

    it('responde 429 al cuarto pedido pendiente de la misma mesa', async () => {
        const atencion = await crearAtencion('Aprobada');
        for (let i = 0; i < 3; i += 1) {
            assert.equal((await pedir(cuerpoMesa(atencion.token))).estado, 201);
        }
        const r = await pedir(cuerpoMesa(atencion.token));
        assert.equal(r.estado, 429);
        assert.equal(r.datos.mensaje, MENSAJES.limite);
    });

    it('revisa el límite de pendientes antes que los productos', async () => {
        const atencion = await crearAtencion('Aprobada');
        for (let i = 0; i < 3; i += 1) {
            await pedir(cuerpoMesa(atencion.token));
        }
        const lineas = [{ idProducto: 2147483000, cantidad: 1 }];
        const r = await pedir(cuerpoMesa(atencion.token, { lineas }));
        assert.equal(r.estado, 429);
    });
});

describe('Pedido de un cliente, recoger y domicilio', () => {
    let producto;

    before(async () => {
        producto = await crearProducto({ precio: 2000, stock: 50 });
    });

    /**
     * Cuerpo de un pedido de cliente.
     * @param {object} [cambios] Campos que se quieren cambiar
     * @returns {object}
     */
    function cuerpoCliente(cambios = {}) {
        return { lineas: [{ idProducto: producto.id, cantidad: 3 }], ...cambios };
    }

    for (const [descripcion, direccion] of [
        ['ausente', undefined],
        ['vacía', ''],
        ['solo con espacios', '        '],
        ['de 4 caracteres', 'Cll1'],
        ['de más de 200 caracteres', 'D'.repeat(201)]
    ]) {
        it(`responde 400 en un domicilio con la dirección ${descripcion}`, async () => {
            const cliente = await crearUsuario('Cliente');
            const r = await pedir(cuerpoCliente({ tipo: 'Domicilio', direccion }), cliente.token);
            assert.equal(r.estado, 400);
            assert.equal(r.datos.mensaje, MENSAJES.direccion);
            assert.equal(await contarPedidosDe(cliente.id), 0);
        });
    }

    it('un pedido para recoger no necesita dirección y no cobra envío', async () => {
        const cliente = await crearUsuario('Cliente');
        const stockAntes = await stockDe(producto.id);
        const r = await pedir(cuerpoCliente({ tipo: 'Recoger', direccion: 'Calle 10 # 5-5' }), cliente.token);
        assert.equal(r.estado, 201);
        assert.equal(r.datos.total, 6000);
        assert.equal(r.datos.mensaje, MENSAJES.enviado);
        const { pedido, lineas } = await leerPedido(r.datos.numero);
        assert.equal(pedido.tipo_pedido, 'Recoger');
        assert.equal(pedido.id_cliente, cliente.id);
        assert.equal(pedido.id_atencion, null);
        assert.equal(pedido.nombre_cliente, 'Prueba Temporal');
        assert.equal(pedido.telefono_cliente, '3001234567');
        assert.equal(pedido.direccion_entrega, null);
        assert.equal(Number(pedido.costo_envio), 0);
        assert.equal(Number(pedido.total), 6000);
        assert.equal(pedido.estado, 'Pendiente');
        assert.equal(lineas.length, 1);
        assert.equal(lineas[0].cantidad, 3);
        assert.equal(Number(lineas[0].precio_unitario), 2000);
        assert.equal(Number(lineas[0].subtotal), 6000);
        assert.equal(await stockDe(producto.id), stockAntes);
    });

    it('descuenta el stock cuando Ventas confirma el pago del pedido', async () => {
        const cliente = await crearUsuario('Cliente');
        const stockAntes = await stockDe(producto.id);
        const r = await pedir(cuerpoCliente(), cliente.token);
        assert.equal(r.estado, 201);
        const aceptado = await llamar('POST', `/${r.datos.numero}/pago`, { metodoPago: 'Nequi' }, tokenVentas);
        assert.equal(aceptado.estado, 201);
        assert.equal(aceptado.datos.mensaje, `Pago confirmado. Pedido ${r.datos.numero} enviado a cocina`);
        assert.equal(await stockDe(producto.id), stockAntes - 3);
        const { pedido } = await leerPedido(r.datos.numero);
        assert.equal(pedido.estado, 'En preparacion');
    });

    it('un tipo desconocido o ausente se toma como recoger', async () => {
        const cliente = await crearUsuario('Cliente');
        const primero = await pedir(cuerpoCliente({ tipo: 'Volando' }), cliente.token);
        const segundo = await pedir(cuerpoCliente(), cliente.token);
        assert.equal((await leerPedido(primero.datos.numero)).pedido.tipo_pedido, 'Recoger');
        assert.equal((await leerPedido(segundo.datos.numero)).pedido.tipo_pedido, 'Recoger');
    });

    it('un domicilio suma el costo de envío y guarda la dirección sin espacios sobrantes', async () => {
        const cliente = await crearUsuario('Cliente');
        const r = await pedir(cuerpoCliente({ tipo: 'Domicilio', direccion: '  Calle 10 # 5-5  ' }), cliente.token);
        assert.equal(r.estado, 201);
        assert.equal(r.datos.total, 8000);
        const { pedido } = await leerPedido(r.datos.numero);
        assert.equal(pedido.tipo_pedido, 'Domicilio');
        assert.equal(pedido.direccion_entrega, 'Calle 10 # 5-5');
        assert.equal(Number(pedido.costo_envio), 2000);
        assert.equal(Number(pedido.total), 8000);
        assert.equal(pedido.telefono_cliente, '3001234567');
    });

    it('acepta una dirección de exactamente 5 caracteres', async () => {
        const cliente = await crearUsuario('Cliente');
        const r = await pedir(cuerpoCliente({ tipo: 'Domicilio', direccion: 'Cll 1' }), cliente.token);
        assert.equal(r.estado, 201);
    });

    it('responde 429 al cuarto pedido pendiente del cliente', async () => {
        const cliente = await crearUsuario('Cliente');
        for (let i = 0; i < 3; i += 1) {
            assert.equal((await pedir(cuerpoCliente(), cliente.token)).estado, 201);
        }
        const r = await pedir(cuerpoCliente(), cliente.token);
        assert.equal(r.estado, 429);
        assert.equal(r.datos.mensaje, MENSAJES.limite);
        assert.equal(await contarPedidosDe(cliente.id), 3);
    });

    it('revisa el límite de pendientes antes que los productos', async () => {
        const cliente = await crearUsuario('Cliente');
        for (let i = 0; i < 3; i += 1) {
            await pedir(cuerpoCliente(), cliente.token);
        }
        const r = await pedir({ lineas: [{ idProducto: 2147483000, cantidad: 1 }] }, cliente.token);
        assert.equal(r.estado, 429);
    });

    it('vuelve a dejar pedir cuando Ventas rechaza un pedido pendiente', async () => {
        const cliente = await crearUsuario('Cliente');
        const primero = await pedir(cuerpoCliente(), cliente.token);
        await pedir(cuerpoCliente(), cliente.token);
        await pedir(cuerpoCliente(), cliente.token);
        assert.equal((await pedir(cuerpoCliente(), cliente.token)).estado, 429);
        const rechazo = await llamar('PATCH', `/${primero.datos.numero}/estado`, { accion: 'rechazar' }, tokenVentas);
        assert.equal(rechazo.estado, 200);
        assert.equal((await pedir(cuerpoCliente(), cliente.token)).estado, 201);
    });
});

describe('Pedido, productos y existencias', () => {
    // Cada prueba usa su propio cliente, porque el límite de pedidos por minuto se cuenta por cuenta
    const tokenNuevo = async () => (await crearUsuario('Cliente')).token;

    it('responde 400 si el producto no existe', async () => {
        const r = await pedir({ lineas: [{ idProducto: 2147483000, cantidad: 1 }] }, await tokenNuevo());
        assert.equal(r.estado, 400);
        assert.equal(r.datos.mensaje, MENSAJES.sinProducto);
    });

    for (const [descripcion, idProducto] of [
        ['en texto', 'abc'],
        ['ausente', undefined],
        ['negativo', -4]
    ]) {
        it(`responde 400 si el identificador del producto es ${descripcion}`, async () => {
            const r = await pedir({ lineas: [{ idProducto, cantidad: 1 }] }, await tokenNuevo());
            assert.equal(r.estado, 400);
            assert.equal(r.datos.mensaje, MENSAJES.sinProducto);
        });
    }

    it('responde 400 si el producto está inhabilitado', async () => {
        const inhabilitado = await crearProducto({ activo: 0 });
        const r = await pedir({ lineas: [{ idProducto: inhabilitado.id, cantidad: 1 }] }, await tokenNuevo());
        assert.equal(r.estado, 400);
        assert.equal(r.datos.mensaje, MENSAJES.sinProducto);
    });

    it('responde 409 si la cantidad supera el stock', async () => {
        const escaso = await crearProducto({ stock: 2 });
        const r = await pedir({ lineas: [{ idProducto: escaso.id, cantidad: 3 }] }, await tokenNuevo());
        assert.equal(r.estado, 409);
        assert.equal(r.datos.mensaje, `No hay suficiente ${escaso.nombre}`);
    });

    it('responde 409 si el stock está en cero', async () => {
        const agotado = await crearProducto({ stock: 0 });
        const r = await pedir({ lineas: [{ idProducto: agotado.id, cantidad: 1 }] }, await tokenNuevo());
        assert.equal(r.estado, 409);
        assert.equal(r.datos.mensaje, `No hay suficiente ${agotado.nombre}`);
    });

    it('suma las líneas del mismo producto para comparar con el stock', async () => {
        const escaso = await crearProducto({ stock: 3 });
        const lineas = [
            { idProducto: escaso.id, cantidad: 2 },
            { idProducto: escaso.id, cantidad: 2 }
        ];
        const r = await pedir({ lineas }, await tokenNuevo());
        assert.equal(r.estado, 409);
        assert.equal(r.datos.mensaje, `No hay suficiente ${escaso.nombre}`);
    });

    it('responde con el primer problema que encuentra en el orden de las líneas', async () => {
        const escaso = await crearProducto({ stock: 1 });
        const faltante = { idProducto: 2147483000, cantidad: 1 };
        const sinStock = { idProducto: escaso.id, cantidad: 2 };
        assert.equal((await pedir({ lineas: [sinStock, faltante] }, await tokenNuevo())).estado, 409);
        assert.equal((await pedir({ lineas: [faltante, sinStock] }, await tokenNuevo())).estado, 400);
    });

    it('acepta pedir exactamente el stock disponible', async () => {
        const justo = await crearProducto({ stock: 2 });
        const r = await pedir({ lineas: [{ idProducto: justo.id, cantidad: 2 }] }, await tokenNuevo());
        assert.equal(r.estado, 201);
    });

    it('no guarda ningún pedido cuando una línea falla', async () => {
        const otro = await crearUsuario('Cliente');
        const bueno = await crearProducto();
        const lineas = [
            { idProducto: bueno.id, cantidad: 1 },
            { idProducto: 2147483000, cantidad: 1 }
        ];
        assert.equal((await pedir({ lineas }, otro.token)).estado, 400);
        assert.equal(await contarPedidosDe(otro.id), 0);
    });
});

describe('Pedido, cálculo del precio por tipo de producto y por opciones', () => {
    let arepa;
    let bebida;
    let simple;
    let cliente;

    before(async () => {
        arepa = await crearProducto({ tipo: 'Arepa', precio: 5000 });
        bebida = await crearProducto({ tipo: 'Bebida', precio: 3000 });
        simple = await crearProducto({ tipo: 'Simple', precio: 2000 });
        cliente = await crearUsuario('Cliente');
    });

    it('calcula cada línea según el tipo del producto y las opciones elegidas', async () => {
        const casos = [
            ['arepa sin opciones', () => arepa, undefined, 5000, 'Aliñada'],
            ['arepa Simple', () => arepa, { tipo: 'Simple' }, 4800, 'Simple'],
            [
                'arepa Aliñada con carne',
                () => arepa,
                { tipo: 'Aliñada', adicionales: ['carne'] },
                6000,
                'Aliñada, +Carne'
            ],
            [
                'arepa Simple con queso y carne',
                () => arepa,
                { tipo: 'Simple', adicionales: ['queso', 'carne'] },
                6300,
                'Simple, +Queso, +Carne'
            ],
            [
                'arepa con un adicional repetido',
                () => arepa,
                { adicionales: ['carne', 'carne', 'queso'] },
                6500,
                'Aliñada, +Carne, +Queso'
            ],
            [
                'arepa con tipo y adicional desconocidos',
                () => arepa,
                { tipo: 'Gigante', adicionales: ['jamon'] },
                5000,
                'Aliñada'
            ],
            [
                'arepa con un tipo heredado del objeto',
                () => arepa,
                { tipo: 'toString', adicionales: ['constructor'] },
                5000,
                'Aliñada'
            ],
            ['arepa con opciones en texto', () => arepa, 'carne', 5000, 'Aliñada'],
            ['arepa con opciones nulas', () => arepa, null, 5000, 'Aliñada'],
            ['arepa con adicionales que no son una lista', () => arepa, { adicionales: 'carne' }, 5000, 'Aliñada'],
            [
                'arepa con cantidades de añadidos',
                () => arepa,
                { adicionales: { queso: 2, carne: 1 } },
                7000,
                'Aliñada, +Queso x2, +Carne'
            ],
            ['arepa con cantidades no válidas', () => arepa, { adicionales: { queso: 9, carne: 0 } }, 5000, 'Aliñada'],
            ['bebida sin opciones', () => bebida, undefined, 3000, 'Mediano'],
            ['bebida Pequeño', () => bebida, { tamano: 'Pequeño' }, 2700, 'Pequeño'],
            ['bebida Mediano', () => bebida, { tamano: 'Mediano' }, 3000, 'Mediano'],
            ['bebida Grande', () => bebida, { tamano: 'Grande' }, 3500, 'Grande'],
            ['bebida con un tamaño desconocido', () => bebida, { tamano: 'Enorme' }, 3000, 'Mediano'],
            ['bebida con opciones de arepa', () => bebida, { tipo: 'Simple', adicionales: ['carne'] }, 3000, 'Mediano'],
            [
                'producto simple con opciones',
                () => simple,
                { tamano: 'Grande', tipo: 'Simple', adicionales: ['carne'] },
                2000,
                null
            ]
        ];
        const lineas = casos.map(([, producto, opciones], i) => ({
            idProducto: producto().id,
            cantidad: (i % 3) + 1,
            opciones
        }));
        const r = await pedir({ lineas }, cliente.token);
        assert.equal(r.estado, 201);
        const { pedido, lineas: guardadas } = await leerPedido(r.datos.numero);
        assert.equal(guardadas.length, casos.length);
        let total = 0;
        casos.forEach(([descripcion, , , precio, texto], i) => {
            const cantidad = (i % 3) + 1;
            total += precio * cantidad;
            assert.equal(Number(guardadas[i].precio_unitario), precio, `precio de ${descripcion}`);
            assert.equal(Number(guardadas[i].subtotal), precio * cantidad, `subtotal de ${descripcion}`);
            assert.equal(guardadas[i].opciones, texto, `opciones de ${descripcion}`);
        });
        assert.equal(r.datos.total, total);
        assert.equal(Number(pedido.total), total);
    });

    it('ignora el precio que manda el navegador', async () => {
        const otro = await crearUsuario('Cliente');
        const lineas = [{ idProducto: simple.id, cantidad: 1, precio: 1, precioUnitario: 1, subtotal: 1 }];
        const r = await pedir({ lineas, total: 1 }, otro.token);
        assert.equal(r.estado, 201);
        assert.equal(r.datos.total, 2000);
    });

    it('guarda las notas sin espacios sobrantes y deja en nulo las vacías', async () => {
        const otro = await crearUsuario('Cliente');
        const lineas = [
            { idProducto: simple.id, cantidad: 1, nota: '  sin cebolla  ' },
            { idProducto: simple.id, cantidad: 1, nota: '' },
            { idProducto: simple.id, cantidad: 1 },
            { idProducto: simple.id, cantidad: 1, nota: 12 },
            { idProducto: simple.id, cantidad: 1, nota: 'n'.repeat(150) }
        ];
        const r = await pedir({ lineas }, otro.token);
        assert.equal(r.estado, 201);
        const { lineas: guardadas } = await leerPedido(r.datos.numero);
        assert.deepEqual(
            guardadas.map(l => l.nota),
            ['sin cebolla', null, null, '12', 'n'.repeat(150)]
        );
    });

    it('acepta un pedido de 20 líneas con 20 unidades de la misma línea', async () => {
        const otro = await crearUsuario('Cliente');
        const lineas = Array.from({ length: 20 }, () => ({ idProducto: simple.id, cantidad: 1 }));
        const r = await pedir({ lineas }, otro.token);
        assert.equal(r.estado, 201);
        assert.equal(r.datos.total, 40000);
        const grande = await pedir({ lineas: [{ idProducto: simple.id, cantidad: 20 }] }, otro.token);
        assert.equal(grande.estado, 201);
        assert.equal(grande.datos.total, 40000);
    });
});
