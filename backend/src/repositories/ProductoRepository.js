import { ConexionBD } from '../config/ConexionBD.js';
import { Producto } from '../models/Producto.js';

// Columnas de un producto con los nombres que usa la API
const COLUMNAS = `p.id_producto AS id, p.nombre_producto AS nombre, p.descripcion, p.subcategoria, p.tipo,
    p.precio, p.stock, p.imagen, p.activo, p.id_categoria AS idCategoria, c.nombre_categoria AS categoria`;

/** Consultas de las tablas productos y categorias: crear, consultar, actualizar y eliminar. */
export class ProductoRepository {
    db = ConexionBD.obtenerPool();

    /**
     * Consulta productos con filtros opcionales.
     * @param {object} [filtros] Filtros de la consulta
     * @param {string} [filtros.texto] Parte del nombre del producto
     * @param {number|null} [filtros.idCategoria] Categoría a la que pertenece
     * @param {string} [filtros.estado] activos, inactivos o todos
     * @returns {Promise<object[]>} Productos ordenados por identificador
     */
    async listar({ texto = '', idCategoria = null, estado = 'activos' } = {}) {
        const condiciones = [];
        const parametros = [];

        if (estado === 'activos') condiciones.push('p.activo = 1');
        if (estado === 'inactivos') condiciones.push('p.activo = 0');
        if (texto) {
            // Los signos % y _ del texto se buscan tal cual, no como comodines
            condiciones.push('p.nombre_producto LIKE ?');
            parametros.push(`%${texto.replace(/[\\%_]/g, '\\$&')}%`);
        }
        if (idCategoria) {
            condiciones.push('p.id_categoria = ?');
            parametros.push(idCategoria);
        }

        const donde = condiciones.length ? `WHERE ${condiciones.join(' AND ')}` : '';
        const [filas] = await this.db.execute(
            `SELECT ${COLUMNAS}
             FROM productos p JOIN categorias c ON c.id_categoria = p.id_categoria
             ${donde} ORDER BY p.id_producto`,
            parametros
        );
        return filas.map(Producto.desdeFila);
    }

    /**
     * Busca un producto por su identificador, esté activo o no.
     * @param {number} id Identificador del producto
     * @returns {Promise<object|null>} El producto o null si no existe
     */
    async buscarPorId(id) {
        const [filas] = await this.db.execute(
            `SELECT ${COLUMNAS}
             FROM productos p JOIN categorias c ON c.id_categoria = p.id_categoria
             WHERE p.id_producto = ?`,
            [id]
        );
        return filas[0] ? Producto.desdeFila(filas[0]) : null;
    }

    /**
     * Busca un producto por su nombre, sin distinguir mayúsculas.
     * @param {string} nombre Nombre exacto
     * @returns {Promise<object|null>} El producto o null
     */
    async buscarPorNombre(nombre) {
        const [filas] = await this.db.execute('SELECT id_producto AS id FROM productos WHERE nombre_producto = ?', [
            nombre
        ]);
        return filas[0] ?? null;
    }

    /**
     * Lista las categorías activas del menú.
     * @returns {Promise<object[]>} Identificador y nombre de cada categoría
     */
    async listarCategorias() {
        const [filas] = await this.db.execute(
            `SELECT id_categoria AS id, nombre_categoria AS nombre
             FROM categorias WHERE activo = 1 ORDER BY id_categoria`
        );
        return filas;
    }

    /**
     * Revisa que una categoría exista y esté activa.
     * @param {number} id Identificador de la categoría
     * @returns {Promise<boolean>} true si se puede usar
     */
    async existeCategoria(id) {
        const [filas] = await this.db.execute('SELECT 1 FROM categorias WHERE id_categoria = ? AND activo = 1', [id]);
        return filas.length === 1;
    }

    /**
     * Inserta un producto nuevo, activo desde el inicio.
     * @param {object} datos Datos ya validados
     * @returns {Promise<number>} Identificador del producto creado
     */
    async crear(datos) {
        const [resultado] = await this.db.execute(
            `INSERT INTO productos
                (nombre_producto, descripcion, subcategoria, tipo, precio, stock, imagen, id_categoria)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                datos.nombre,
                datos.descripcion,
                datos.subcategoria,
                datos.tipo,
                datos.precio,
                datos.stock,
                datos.imagen,
                datos.idCategoria
            ]
        );
        return resultado.insertId;
    }

    /**
     * Reemplaza los datos de un producto.
     * @param {number} id Identificador del producto
     * @param {object} datos Datos ya validados
     */
    async actualizar(id, datos) {
        await this.db.execute(
            `UPDATE productos
             SET nombre_producto = ?, descripcion = ?, subcategoria = ?, tipo = ?, precio = ?, stock = ?,
                 imagen = ?, id_categoria = ?
             WHERE id_producto = ?`,
            [
                datos.nombre,
                datos.descripcion,
                datos.subcategoria,
                datos.tipo,
                datos.precio,
                datos.stock,
                datos.imagen,
                datos.idCategoria,
                id
            ]
        );
    }

    /**
     * Fija las existencias de un producto.
     * @param {number} id Identificador del producto
     * @param {number} stock Nuevo valor, cero o mayor
     */
    async fijarStock(id, stock) {
        await this.db.execute('UPDATE productos SET stock = ? WHERE id_producto = ?', [stock, id]);
    }

    /**
     * Suma o resta existencias en una sola sentencia, así dos cambios seguidos no se pisan.
     * @param {number} id Identificador del producto
     * @param {number} delta Unidades a sumar o restar
     * @returns {Promise<boolean>} false si el stock habría quedado por debajo de cero
     */
    async ajustarStock(id, delta) {
        const [resultado] = await this.db.execute(
            'UPDATE productos SET stock = stock + ? WHERE id_producto = ? AND stock + ? >= 0',
            [delta, id, delta]
        );
        return resultado.affectedRows === 1;
    }

    /**
     * Habilita o inhabilita un producto sin borrarlo.
     * @param {number} id Identificador del producto
     * @param {boolean} activo true para mostrarlo en el menú
     */
    async cambiarEstado(id, activo) {
        await this.db.execute('UPDATE productos SET activo = ? WHERE id_producto = ?', [activo ? 1 : 0, id]);
    }

    /**
     * Cuenta las líneas de pedidos donde aparece el producto.
     * @param {number} id Identificador del producto
     * @returns {Promise<number>} Cantidad de líneas de pedido
     */
    async contarVentas(id) {
        const [filas] = await this.db.execute('SELECT COUNT(*) AS total FROM detalle_pedidos WHERE id_producto = ?', [
            id
        ]);
        return Number(filas[0].total);
    }

    /**
     * Borra un producto de la tabla. Solo se usa si nunca se vendió.
     * @param {number} id Identificador del producto
     */
    async eliminar(id) {
        await this.db.execute('DELETE FROM productos WHERE id_producto = ?', [id]);
    }
}
