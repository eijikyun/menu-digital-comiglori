import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import 'dotenv/config';
import jwt from 'jsonwebtoken';
import { crearApp } from '../src/app.js';
import { ConexionBD } from '../src/config/ConexionBD.js';

// Pruebas del reporte de ventas. Usan la base real con un producto y pedidos temporales fechados en 2001,
// un año sin ventas reales, para que las cifras sean exactas. Todo se borra al terminar.

const PREFIJO = 'ZZ Reporte';
const CLIENTE = 'ZZ Reporte cliente';
// Los pedidos de mesa necesitan una atención; se usa una ya cerrada de la mesa 1
const TOKEN = 'f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0';
const db = ConexionBD.obtenerPool();

let servidor;
let base;
let tokenAdmin;
let idAtencion;

/**
 * Borra los pedidos y productos temporales.
 * @returns {Promise<void>}
 */
async function limpiar() {
    await db.execute('DELETE FROM pedidos WHERE nombre_cliente = ?', [CLIENTE]);
    await db.execute('DELETE FROM atenciones_mesa WHERE token = ?', [TOKEN]);
    await db.execute('DELETE FROM productos WHERE nombre_producto LIKE ?', [`${PREFIJO}%`]);
}

/**
 * Crea un producto temporal.
 * @param {string} nombre Final del nombre
 * @returns {Promise<number>} Identificador del producto
 */
async function crearProducto(nombre) {
    const [r] = await db.execute(
        `INSERT INTO productos (nombre_producto, tipo, precio, stock, activo, imagen, id_categoria)
         VALUES (?, 'Simple', 2000, 50, 1, './assets/productos/arepa-simple.jpg', 1)`,
        [`${PREFIJO} ${nombre}`]
    );
    return r.insertId;
}

/**
 * Crea un pedido temporal de una sola línea.
 * @param {string} fecha Fecha y hora del pedido
 * @param {string} estado Estado del pedido
 * @param {number} idProducto Producto pedido
 * @param {number} cantidad Unidades
 * @param {number} [envio] Costo del envío
 * @returns {Promise<void>}
 */
async function crearPedido(fecha, estado, idProducto, cantidad, envio = 0) {
    const subtotal = 2000 * cantidad;
    const [r] = await db.execute(
        `INSERT INTO pedidos (fecha, tipo_pedido, id_atencion, nombre_cliente, estado, costo_envio, total)
         VALUES (?, 'Mesa', ?, ?, ?, ?, ?)`,
        [fecha, idAtencion, CLIENTE, estado, envio, subtotal + envio]
    );
    await db.execute(
        `INSERT INTO detalle_pedidos (id_pedido, id_producto, cantidad, precio_unitario, subtotal)
         VALUES (?, ?, ?, 2000, ?)`,
        [r.insertId, idProducto, cantidad, subtotal]
    );
}

/**
 * Pide el reporte a la API de pruebas.
 * @param {string} consulta Parámetros de la ruta
 * @param {string|null} [token] Token de sesión
 * @returns {Promise<{estado: number, datos: object}>} Respuesta
 */
async function pedirReporte(consulta, token = tokenAdmin) {
    const respuesta = await fetch(`${base}/api/v1/reportes/ventas${consulta}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
    });
    return { estado: respuesta.status, datos: await respuesta.json() };
}

describe('Reporte de ventas', () => {
    before(async () => {
        await limpiar();
        const [atencion] = await db.execute(
            `INSERT INTO atenciones_mesa (id_mesa, token, estado, respondida_en)
             SELECT id_mesa, ?, 'Cerrada', NOW() FROM mesas WHERE numero = 1`,
            [TOKEN]
        );
        idAtencion = atencion.insertId;
        const mucho = await crearProducto('mucho');
        const poco = await crearProducto('poco');
        await crearPedido('2001-03-01 08:00:00', 'Entregado', mucho, 3);
        await crearPedido('2001-03-02 23:59:00', 'Entregado', mucho, 2, 2000);
        await crearPedido('2001-03-02 12:00:00', 'Entregado', poco, 1);
        await crearPedido('2001-03-02 12:00:00', 'Rechazado', poco, 9);
        await crearPedido('2001-03-02 12:00:00', 'Pendiente', poco, 9);
        await crearPedido('2001-03-03 00:00:00', 'Entregado', poco, 9);
        tokenAdmin = jwt.sign({ id: 1, rol: 'Administrador' }, process.env.JWT_SECRET, { expiresIn: '5m' });
        servidor = crearApp().listen(0);
        base = `http://127.0.0.1:${servidor.address().port}`;
    });

    after(async () => {
        await limpiar();
        servidor?.close();
        await db.end();
    });

    it('suma solo los pedidos entregados del rango, con el envío', async () => {
        const { estado, datos } = await pedirReporte('?desde=2001-03-01&hasta=2001-03-02');
        assert.equal(estado, 200);
        assert.equal(datos.ingresos, 14000);
        assert.equal(datos.pedidos, 3);
        assert.equal(datos.unidades, 6);
        assert.equal(datos.masVendidos[0].imagen, './assets/productos/arepa-simple.jpg');
        assert.deepEqual(
            datos.masVendidos.map(p => [p.nombre, p.unidades]),
            [
                [`${PREFIJO} mucho`, 5],
                [`${PREFIJO} poco`, 1]
            ]
        );
    });

    it('responde en ceros cuando no hubo ventas', async () => {
        const { datos } = await pedirReporte('?desde=2000-01-01&hasta=2000-01-31');
        assert.deepEqual([datos.ingresos, datos.pedidos, datos.unidades, datos.masVendidos], [0, 0, 0, []]);
    });

    it('rechaza fechas que faltan, no existen o están al revés', async () => {
        for (const consulta of ['', '?desde=2001-02-30&hasta=2001-03-01', '?desde=2001-03-05&hasta=2001-03-01']) {
            assert.equal((await pedirReporte(consulta)).estado, 400);
        }
    });

    it('solo deja entrar al Administrador', async () => {
        const consulta = '?desde=2001-03-01&hasta=2001-03-02';
        assert.equal((await pedirReporte(consulta, null)).estado, 401);
        const ventas = jwt.sign({ id: 1, rol: 'Ventas' }, process.env.JWT_SECRET, { expiresIn: '5m' });
        assert.equal((await pedirReporte(consulta, ventas)).estado, 403);
    });
});
