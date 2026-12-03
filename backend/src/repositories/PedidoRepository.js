import { ConexionBD } from '../config/ConexionBD.js';

/** Consultas de las tablas pedidos y detalle_pedidos. */
export class PedidoRepository {
    db = ConexionBD.obtenerPool();

    /**
     * Busca los productos activos de una lista de identificadores.
     * @param {number[]} ids Identificadores de producto
     * @returns {Promise<object[]>} Productos con precio, stock y tipo
     */
    async buscarProductos(ids) {
        if (ids.length === 0) return [];
        const marcas = ids.map(() => '?').join(', ');
        const [filas] = await this.db.execute(
            `SELECT id_producto, nombre_producto, precio, stock, tipo
             FROM productos WHERE activo = 1 AND id_producto IN (${marcas})`,
            ids
        );
        return filas;
    }

    /**
     * Cuenta los pedidos pendientes de una atención de mesa o de un cliente.
     * @param {'id_atencion'|'id_cliente'} campo Columna por la que se cuenta
     * @param {number} valor Identificador de la atención o del cliente
     * @returns {Promise<number>} Cantidad de pedidos pendientes
     */
    async contarPendientes(campo, valor) {
        const columna = campo === 'id_atencion' ? 'id_atencion' : 'id_cliente';
        const [filas] = await this.db.execute(
            `SELECT COUNT(*) AS total FROM pedidos WHERE ${columna} = ? AND estado = 'Pendiente'`,
            [valor]
        );
        return filas[0].total;
    }

    /**
     * Inserta la fila del pedido dentro de una transacción abierta.
     * @param {import('mysql2/promise').PoolConnection} conexion Conexión con la transacción abierta
     * @param {object} pedido Datos del pedido
     * @returns {Promise<number>} Número del pedido creado
     */
    async insertarPedido(conexion, pedido) {
        const [resultado] = await conexion.execute(
            `INSERT INTO pedidos (tipo_pedido, id_atencion, id_cliente, nombre_cliente,
                                  telefono_cliente, direccion_entrega, costo_envio, total)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                pedido.tipo,
                pedido.idAtencion,
                pedido.idCliente,
                pedido.nombre,
                pedido.telefono,
                pedido.direccion,
                pedido.costoEnvio,
                pedido.total
            ]
        );
        return resultado.insertId;
    }

    /**
     * Inserta una línea del detalle de un pedido dentro de una transacción abierta.
     * @param {import('mysql2/promise').PoolConnection} conexion Conexión con la transacción abierta
     * @param {number} idPedido Número del pedido al que pertenece la línea
     * @param {object} linea Línea ya calculada
     * @returns {Promise<void>}
     */
    async insertarLinea(conexion, idPedido, linea) {
        await conexion.execute(
            `INSERT INTO detalle_pedidos
                (id_pedido, id_producto, cantidad, precio_unitario, subtotal, opciones, nota)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                idPedido,
                linea.idProducto,
                linea.cantidad,
                linea.precioUnitario,
                linea.subtotal,
                linea.opciones,
                linea.nota
            ]
        );
    }

    /**
     * Guarda un pedido con su detalle en una sola transacción.
     * @param {object} pedido Datos del pedido y sus líneas ya calculadas
     * @returns {Promise<number>} Número del pedido creado
     */
    async crear(pedido) {
        const conexion = await this.db.getConnection();
        try {
            await conexion.beginTransaction();
            const idPedido = await this.insertarPedido(conexion, pedido);
            for (const linea of pedido.lineas) {
                await this.insertarLinea(conexion, idPedido, linea);
            }
            await conexion.commit();
            return idPedido;
        } catch (error) {
            await conexion.rollback();
            throw error;
        } finally {
            conexion.release();
        }
    }

    /**
     * Lista los pedidos de uno o varios estados con su detalle y su mesa.
     * @param {string[]} estados Estados a consultar
     * @param {string} rol Rol del usuario; Cocina no recibe teléfono ni dirección
     * @returns {Promise<object[]>} Pedidos con sus líneas
     */
    async listarPorEstado(estados, rol) {
        const marcas = estados.map(() => '?').join(', ');
        const datosPersonales = rol === 'Cocina' ? '' : 'p.telefono_cliente, p.direccion_entrega, ';
        const [pedidos] = await this.db.execute(
            `SELECT p.id_pedido, p.fecha, p.tipo_pedido, p.nombre_cliente, ${datosPersonales}
                    p.estado, p.costo_envio, p.total, m.numero AS mesa
             FROM pedidos p
             LEFT JOIN atenciones_mesa a ON a.id_atencion = p.id_atencion
             LEFT JOIN mesas m ON m.id_mesa = a.id_mesa
             WHERE p.estado IN (${marcas})
             ORDER BY p.fecha`,
            estados
        );
        if (pedidos.length === 0) return [];
        const ids = pedidos.map(p => p.id_pedido);
        const [lineas] = await this.db.execute(
            `SELECT d.id_pedido, d.cantidad, d.subtotal, d.opciones, d.nota,
                    pr.nombre_producto, pr.imagen
             FROM detalle_pedidos d
             JOIN productos pr ON pr.id_producto = d.id_producto
             WHERE d.id_pedido IN (${ids.map(() => '?').join(', ')})`,
            ids
        );
        return pedidos.map(p => ({ ...p, lineas: lineas.filter(l => l.id_pedido === p.id_pedido) }));
    }

    /**
     * Cambia el estado de un pedido si está en el estado esperado.
     * Al pasar a preparación descuenta el stock de cada producto.
     * @param {number} id Número del pedido
     * @param {string} actual Estado en que debe estar
     * @param {string} nuevo Estado nuevo
     * @param {number} idUsuario Empleado que hace el cambio
     * @returns {Promise<boolean>} true si se cambió
     */
    async cambiarEstado(id, actual, nuevo, idUsuario) {
        const conexion = await this.db.getConnection();
        try {
            await conexion.beginTransaction();
            const [resultado] = await conexion.execute(
                `UPDATE pedidos SET estado = ?, id_usuario = COALESCE(id_usuario, ?)
                 WHERE id_pedido = ? AND estado = ?`,
                [nuevo, idUsuario, id, actual]
            );
            if (resultado.affectedRows > 0 && nuevo === 'En preparacion') {
                await conexion.execute(
                    `UPDATE productos pr
                     JOIN (SELECT id_producto, SUM(cantidad) AS cantidad
                           FROM detalle_pedidos WHERE id_pedido = ? GROUP BY id_producto) d
                       ON d.id_producto = pr.id_producto
                     SET pr.stock = pr.stock - d.cantidad`,
                    [id]
                );
            }
            await conexion.commit();
            return resultado.affectedRows > 0;
        } catch (error) {
            await conexion.rollback();
            throw error;
        } finally {
            conexion.release();
        }
    }
}
