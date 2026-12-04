import { ConexionBD } from '../config/ConexionBD.js';

// Una venta es un pedido entregado; el rango incluye completo el día final
const VENTAS_DEL_RANGO = `p.estado = 'Entregado' AND p.fecha >= ? AND p.fecha < DATE_ADD(?, INTERVAL 1 DAY)`;
const MAXIMO_PRODUCTOS = 4;

/** Consultas de los reportes de ventas sobre pedidos y detalle_pedidos. */
export class ReporteRepository {
    db = ConexionBD.obtenerPool();

    /**
     * Suma los ingresos, con envíos incluidos, y cuenta los pedidos entregados del rango.
     * @param {string} desde Primer día, AAAA-MM-DD
     * @param {string} hasta Último día, AAAA-MM-DD
     * @returns {Promise<{ingresos: number, pedidos: number}>} Totales del rango
     */
    async totales(desde, hasta) {
        const [filas] = await this.db.execute(
            `SELECT COALESCE(SUM(p.total), 0) AS ingresos, COUNT(*) AS pedidos
             FROM pedidos p WHERE ${VENTAS_DEL_RANGO}`,
            [desde, hasta]
        );
        return { ingresos: Number(filas[0].ingresos), pedidos: Number(filas[0].pedidos) };
    }

    /**
     * Cuenta las unidades vendidas de todos los productos en el rango.
     * @param {string} desde Primer día, AAAA-MM-DD
     * @param {string} hasta Último día, AAAA-MM-DD
     * @returns {Promise<number>} Unidades vendidas
     */
    async unidadesVendidas(desde, hasta) {
        const [filas] = await this.db.execute(
            `SELECT COALESCE(SUM(d.cantidad), 0) AS unidades
             FROM detalle_pedidos d JOIN pedidos p ON p.id_pedido = d.id_pedido
             WHERE ${VENTAS_DEL_RANGO}`,
            [desde, hasta]
        );
        return Number(filas[0].unidades);
    }

    /**
     * Lista los productos con más unidades vendidas en el rango.
     * @param {string} desde Primer día, AAAA-MM-DD
     * @param {string} hasta Último día, AAAA-MM-DD
     * @returns {Promise<{nombre: string, imagen: string, unidades: number, ingresos: number}[]>} De más a menos
     */
    async masVendidos(desde, hasta) {
        const [filas] = await this.db.execute(
            `SELECT pr.nombre_producto AS nombre, pr.imagen, SUM(d.cantidad) AS unidades, SUM(d.subtotal) AS ingresos
             FROM detalle_pedidos d
             JOIN pedidos p ON p.id_pedido = d.id_pedido
             JOIN productos pr ON pr.id_producto = d.id_producto
             WHERE ${VENTAS_DEL_RANGO}
             GROUP BY pr.id_producto, pr.nombre_producto, pr.imagen
             ORDER BY unidades DESC, ingresos DESC, nombre
             LIMIT ${MAXIMO_PRODUCTOS}`,
            [desde, hasta]
        );
        return filas.map(f => ({ ...f, unidades: Number(f.unidades), ingresos: Number(f.ingresos) }));
    }
}
