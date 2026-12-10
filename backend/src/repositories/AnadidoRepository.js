import { ConexionBD } from '../config/ConexionBD.js';

/** Consultas de las tablas anadidos y producto_anadidos. */
export class AnadidoRepository {
    db = ConexionBD.obtenerPool();

    /**
     * Lista todos los añadidos con cuántos productos los usan.
     * @returns {Promise<object[]>} Añadidos ordenados por nombre
     */
    async listar() {
        const [filas] = await this.db.execute(
            `SELECT a.id_anadido AS id, a.nombre_anadido AS nombre, a.precio, a.activo = 1 AS activo,
                    COUNT(pa.id_producto) AS productos
             FROM anadidos a
             LEFT JOIN producto_anadidos pa ON pa.id_anadido = a.id_anadido
             GROUP BY a.id_anadido
             ORDER BY a.nombre_anadido`
        );
        return filas.map(f => ({ ...f, activo: Boolean(f.activo) }));
    }

    /**
     * Busca un añadido por su identificador.
     * @param {number} id Identificador del añadido
     * @returns {Promise<object|null>} El añadido, o null
     */
    async buscarPorId(id) {
        const todos = await this.listar();
        return todos.find(a => a.id === id) ?? null;
    }

    /**
     * Revisa si otro añadido ya tiene ese nombre, sin importar mayúsculas.
     * @param {string} nombre Nombre a revisar
     * @param {number} [idExcluido] Añadido que se está editando
     * @returns {Promise<boolean>} true si el nombre ya está en uso
     */
    async nombreEnUso(nombre, idExcluido = 0) {
        const [filas] = await this.db.execute(
            'SELECT 1 FROM anadidos WHERE LOWER(nombre_anadido) = LOWER(?) AND id_anadido <> ?',
            [nombre, idExcluido]
        );
        return filas.length > 0;
    }

    /**
     * Inserta un añadido nuevo, activo desde el inicio.
     * @param {{nombre: string, precio: number}} datos Nombre y precio en pesos enteros
     * @returns {Promise<number>} Identificador del añadido creado
     */
    async crear({ nombre, precio }) {
        const [resultado] = await this.db.execute('INSERT INTO anadidos (nombre_anadido, precio) VALUES (?, ?)', [
            nombre,
            precio
        ]);
        return resultado.insertId;
    }

    /**
     * Cambia el nombre y el precio de un añadido.
     * @param {number} id Identificador del añadido
     * @param {{nombre: string, precio: number}} datos Datos ya validados
     * @returns {Promise<boolean>} true si el añadido existe
     */
    async actualizar(id, { nombre, precio }) {
        const [resultado] = await this.db.execute(
            'UPDATE anadidos SET nombre_anadido = ?, precio = ? WHERE id_anadido = ?',
            [nombre, precio, id]
        );
        return resultado.affectedRows > 0;
    }

    /**
     * Habilita o inhabilita un añadido; inhabilitado no se cobra ni se ofrece.
     * @param {number} id Identificador del añadido
     * @param {boolean} activo Estado nuevo
     * @returns {Promise<boolean>} true si el añadido existe
     */
    async cambiarEstado(id, activo) {
        const [resultado] = await this.db.execute('UPDATE anadidos SET activo = ? WHERE id_anadido = ?', [
            activo ? 1 : 0,
            id
        ]);
        return resultado.affectedRows > 0;
    }

    /**
     * Borra un añadido y lo quita de los productos. El detalle de los pedidos guarda el texto, así que no cambia.
     * @param {number} id Identificador del añadido
     * @returns {Promise<boolean>} true si se borró
     */
    async eliminar(id) {
        const [resultado] = await this.db.execute('DELETE FROM anadidos WHERE id_anadido = ?', [id]);
        return resultado.affectedRows > 0;
    }

    /**
     * Lista los añadidos de un producto.
     * @param {number} idProducto Identificador del producto
     * @param {boolean} soloActivos true para el menú del cliente
     * @returns {Promise<object[]>} Añadidos del producto
     */
    async listarDeProducto(idProducto, soloActivos) {
        const [filas] = await this.db.execute(
            `SELECT a.id_anadido AS id, a.nombre_anadido AS nombre, a.precio, a.activo = 1 AS activo
             FROM producto_anadidos pa
             JOIN anadidos a ON a.id_anadido = pa.id_anadido
             WHERE pa.id_producto = ? ${soloActivos ? 'AND a.activo = 1' : ''}
             ORDER BY a.nombre_anadido`,
            [idProducto]
        );
        return filas.map(f => ({ ...f, activo: Boolean(f.activo) }));
    }

    /**
     * Cuenta cuántos de los identificadores existen como añadidos.
     * @param {number[]} ids Identificadores a revisar
     * @returns {Promise<number>} Cantidad de añadidos encontrados
     */
    async contarExistentes(ids) {
        if (ids.length === 0) return 0;
        const [filas] = await this.db.execute(
            `SELECT COUNT(*) AS total FROM anadidos WHERE id_anadido IN (${ids.map(() => '?').join(', ')})`,
            ids
        );
        return filas[0].total;
    }

    /**
     * Reemplaza los añadidos de un producto en una transacción.
     * @param {number} idProducto Identificador del producto
     * @param {number[]} ids Añadidos que tendrá el producto; vacío los quita todos
     * @returns {Promise<void>}
     */
    async asignarAProducto(idProducto, ids) {
        const conexion = await this.db.getConnection();
        try {
            await conexion.beginTransaction();
            await conexion.execute('DELETE FROM producto_anadidos WHERE id_producto = ?', [idProducto]);
            for (const id of ids) {
                await conexion.execute('INSERT INTO producto_anadidos (id_producto, id_anadido) VALUES (?, ?)', [
                    idProducto,
                    id
                ]);
            }
            await conexion.commit();
        } catch (error) {
            await conexion.rollback();
            throw error;
        } finally {
            conexion.release();
        }
    }
}
