import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { db, crearEntorno } from './ayudas.js';

// Pruebas de la confirmación del pago (V06) y del comprobante (V07 y C27)

const PREFIJO = 'zz.pagos';
const PRODUCTO = 'ZZ Pagos';
const entorno = crearEntorno(PREFIJO);
let ventas;
let cocina;
let cliente;
let otroCliente;
let idProducto;

/** Borra comprobantes, pedidos, el producto y los usuarios de estas pruebas, en el orden de las llaves. */
async function limpiar() {
    const pedidosDePrueba = `SELECT id_pedido FROM pedidos WHERE id_cliente IN
        (SELECT id_usuario FROM usuarios WHERE email LIKE ?)`;
    await db.execute(`DELETE FROM comprobantes WHERE id_pedido IN (${pedidosDePrueba})`, [`${PREFIJO}.%`]);
    await db.execute(`DELETE FROM pedidos WHERE id_pedido IN (SELECT * FROM (${pedidosDePrueba}) t)`, [`${PREFIJO}.%`]);
    await db.execute('DELETE FROM productos WHERE nombre_producto LIKE ?', [`${PRODUCTO}%`]);
    await db.execute('DELETE FROM usuarios WHERE email LIKE ?', [`${PREFIJO}.%`]);
}

/**
 * Un cliente pide unidades del producto de prueba para recoger. Sin cliente se crea uno nuevo,
 * porque la API deja 6 pedidos por minuto y 3 pendientes por cuenta.
 * @param {number} [cantidad] Unidades
 * @param {{token: string}} [quien] Cliente que pide
 * @returns {Promise<number>} Número del pedido
 */
async function pedir(cantidad = 2, quien = null) {
    const comprador = quien ?? (await entorno.crearUsuario('Cliente'));
    const r = await entorno.llamar(
        'POST',
        '/pedidos',
        { tipo: 'Recoger', lineas: [{ idProducto, cantidad }] },
        comprador.token
    );
    assert.equal(r.estado, 201);
    return r.datos.numero;
}

/**
 * Lee el stock actual del producto de prueba.
 * @returns {Promise<number>} Unidades en stock
 */
async function stock() {
    const [filas] = await db.execute('SELECT stock FROM productos WHERE id_producto = ?', [idProducto]);
    return filas[0].stock;
}

before(async () => {
    await limpiar();
    await entorno.iniciar();
    ventas = await entorno.crearUsuario('Ventas');
    cocina = await entorno.crearUsuario('Cocina');
    cliente = await entorno.crearUsuario('Cliente');
    otroCliente = await entorno.crearUsuario('Cliente');
    const [r] = await db.execute(
        `INSERT INTO productos (nombre_producto, tipo, precio, stock, imagen, id_categoria)
         VALUES (?, 'Simple', 4250, 10, './assets/productos/empanada.jpg', 3)`,
        [`${PRODUCTO} ${entorno.sufijo}`]
    );
    idProducto = r.insertId;
});

after(async () => {
    await limpiar();
    await entorno.terminar();
    await db.end();
});

describe('Confirmar el pago', () => {
    it('aceptar sin pago ya no existe y explica qué hacer', async () => {
        const numero = await pedir();
        const r = await entorno.llamar('PATCH', `/pedidos/${numero}/estado`, { accion: 'aceptar' }, ventas.token);
        assert.equal(r.estado, 400);
        assert.match(r.datos.mensaje, /confirma el pago/);
    });

    it('Cocina y el cliente no pueden confirmar pagos', async () => {
        const numero = await pedir();
        const cuerpo = { metodoPago: 'Nequi' };
        assert.equal((await entorno.llamar('POST', `/pedidos/${numero}/pago`, cuerpo, cocina.token)).estado, 403);
        assert.equal((await entorno.llamar('POST', `/pedidos/${numero}/pago`, cuerpo, cliente.token)).estado, 403);
        assert.equal((await entorno.llamar('POST', `/pedidos/${numero}/pago`, cuerpo)).estado, 401);
    });

    it('rechaza un método desconocido y el efectivo sin valor o con letras', async () => {
        const numero = await pedir();
        const casos = [
            { metodoPago: 'Bitcoin' },
            {},
            { metodoPago: 'Efectivo' },
            { metodoPago: 'Efectivo', valorRecibido: 'diez mil' },
            { metodoPago: 'Efectivo', valorRecibido: -20000 },
            { metodoPago: 'Efectivo', valorRecibido: '20000.5' }
        ];
        for (const cuerpo of casos) {
            const r = await entorno.llamar('POST', `/pedidos/${numero}/pago`, cuerpo, ventas.token);
            assert.equal(r.estado, 400, JSON.stringify(cuerpo));
        }
    });

    it('rechaza efectivo menor que el total sin cambiar el pedido ni el stock', async () => {
        const numero = await pedir();
        const antes = await stock();
        const r = await entorno.llamar(
            'POST',
            `/pedidos/${numero}/pago`,
            { metodoPago: 'Efectivo', valorRecibido: 5000 },
            ventas.token
        );
        assert.equal(r.estado, 400);
        assert.equal(r.datos.mensaje, 'El valor recibido es menor que el total de 8500.00');
        assert.equal(await stock(), antes);
    });

    it('responde 404 si el pedido no existe y 400 si el número no es válido', async () => {
        const cuerpo = { metodoPago: 'Tarjeta' };
        assert.equal((await entorno.llamar('POST', '/pedidos/999999/pago', cuerpo, ventas.token)).estado, 404);
        assert.equal((await entorno.llamar('POST', '/pedidos/abc/pago', cuerpo, ventas.token)).estado, 400);
    });

    it('en efectivo crea el comprobante con el cambio exacto y envía el pedido a cocina', async () => {
        const numero = await pedir();
        const antes = await stock();
        const r = await entorno.llamar(
            'POST',
            `/pedidos/${numero}/pago`,
            { metodoPago: 'Efectivo', valorRecibido: '10000' },
            ventas.token
        );
        assert.equal(r.estado, 201);
        assert.equal(r.datos.mensaje, `Pago confirmado. Pedido ${numero} enviado a cocina`);
        const { comprobante } = r.datos;
        assert.equal(comprobante.numero, `FAC-${new Date().getFullYear()}-${String(numero).padStart(6, '0')}`);
        assert.equal(comprobante.metodoPago, 'Efectivo');
        assert.equal(comprobante.total, '8500.00');
        assert.equal(comprobante.valorRecibido, '10000.00');
        assert.equal(comprobante.cambio, '1500.00');
        assert.equal(comprobante.pedido.estado, 'En preparacion');
        assert.equal(comprobante.pedido.lineas[0].precio_unitario, '4250.00');
        assert.equal(await stock(), antes - 2);
    });

    it('con Nequi no guarda valor recibido ni cambio, y no deja pagar dos veces', async () => {
        const numero = await pedir();
        const r = await entorno.llamar('POST', `/pedidos/${numero}/pago`, { metodoPago: 'Nequi' }, ventas.token);
        assert.equal(r.estado, 201);
        assert.equal(r.datos.comprobante.valorRecibido, null);
        assert.equal(r.datos.comprobante.cambio, null);
        const otraVez = await entorno.llamar('POST', `/pedidos/${numero}/pago`, { metodoPago: 'Nequi' }, ventas.token);
        assert.equal(otraVez.estado, 409);
        assert.equal(otraVez.datos.mensaje, 'El pedido ya no está pendiente de pago');
    });
});

describe('Consultar el comprobante', () => {
    let pagado;
    let sinPagar;

    before(async () => {
        pagado = await pedir(1, cliente);
        await entorno.llamar('POST', `/pedidos/${pagado}/pago`, { metodoPago: 'Tarjeta' }, ventas.token);
        sinPagar = await pedir(1, cliente);
    });

    it('el cliente dueño ve su comprobante en el celular', async () => {
        const r = await entorno.llamar('GET', `/pedidos/${pagado}/comprobante`, undefined, cliente.token);
        assert.equal(r.estado, 200);
        assert.equal(r.datos.comprobante.metodoPago, 'Tarjeta');
        assert.equal(r.datos.comprobante.total, '4250.00');
        assert.equal(r.datos.comprobante.pedido.lineas.length, 1);
        assert.ok(!('token_mesa' in r.datos.comprobante.pedido));
    });

    it('Ventas también lo ve', async () => {
        const r = await entorno.llamar('GET', `/pedidos/${pagado}/comprobante`, undefined, ventas.token);
        assert.equal(r.estado, 200);
    });

    it('otro cliente, Cocina o alguien sin sesión no lo ven', async () => {
        const ruta = `/pedidos/${pagado}/comprobante`;
        assert.equal((await entorno.llamar('GET', ruta, undefined, otroCliente.token)).estado, 403);
        assert.equal((await entorno.llamar('GET', ruta, undefined, cocina.token)).estado, 403);
        assert.equal((await entorno.llamar('GET', ruta)).estado, 403);
        const tokenFalso = { 'X-Token-Mesa': 'a'.repeat(32) };
        assert.equal((await entorno.llamar('GET', ruta, undefined, null, tokenFalso)).estado, 403);
    });

    it('un pedido sin pagar todavía no tiene comprobante', async () => {
        const r = await entorno.llamar('GET', `/pedidos/${sinPagar}/comprobante`, undefined, cliente.token);
        assert.equal(r.estado, 404);
        assert.equal(r.datos.mensaje, 'Este pedido todavía no tiene comprobante');
        const noExiste = await entorno.llamar('GET', '/pedidos/999999/comprobante', undefined, ventas.token);
        assert.equal(noExiste.datos.mensaje, 'El pedido no existe');
    });
});
