import { ConexionBD } from '../config/ConexionBD.js';

/** Consultas de la tabla categorias. */
export class CategoriaRepository {
    db = ConexionBD.obtenerPool();

    /**
     * Lista las categorías con cuántos productos tiene cada una.
     * @param {boolean} soloActivas true para el menú público, false para el Administrador
     * @returns {Promise<object[]>} Categorías ordenadas por su identificador
     */
    async listar(soloActivas) {
        const [filas] = await this.db.execute(
            `SELECT c.id_categoria AS id, c.nombre_categoria AS nombre, c.descripcion, c.imagen,
                    c.activo = 1 AS activo, COUNT(p.id_producto) AS productos
             FROM categorias c
             LEFT JOIN productos p ON p.id_categoria = c.id_categoria
             ${soloActivas ? 'WHERE c.activo = 1' : ''}
             GROUP BY c.id_categoria
             ORDER BY c.id_categoria`
        );
        return filas.map(f => ({ ...f, activo: Boolean(f.activo) }));
    }

    /**
     * Busca una categoría por su identificador.
     * @param {number} id Identificador de la categoría
     * @returns {Promise<object|null>} La categoría con su número de productos, o null
     */
    async buscarPorId(id) {
        const todas = await this.listar(false);
        return todas.find(c => c.id === id) ?? null;
    }

    /**
     * Busca otra categoría con el mismo nombre, sin importar mayúsculas.
     * @param {string} nombre Nombre a revisar
     * @param {number} [idExcluido] Categoría que se está editando
     * @returns {Promise<boolean>} true si el nombre ya está en uso
     */
    async nombreEnUso(nombre, idExcluido = 0) {
        const [filas] = await this.db.execute(
            'SELECT 1 FROM categorias WHERE LOWER(nombre_categoria) = LOWER(?) AND id_categoria <> ?',
            [nombre, idExcluido]
        );
        return filas.length > 0;
    }

    /**
     * Inserta una categoría nueva, activa desde el inicio.
     * @param {{nombre: string, descripcion: string|null, imagen: string|null}} datos Datos ya validados
     * @returns {Promise<number>} Identificador de la categoría creada
     */
    async crear({ nombre, descripcion, imagen }) {
        const [resultado] = await this.db.execute(
            'INSERT INTO categorias (nombre_categoria, descripcion, imagen) VALUES (?, ?, ?)',
            [nombre, descripcion, imagen]
        );
        return resultado.insertId;
    }

    /**
     * Cambia el nombre, la descripción y la imagen de una categoría.
     * @param {number} id Identificador de la categoría
     * @param {{nombre: string, descripcion: string|null, imagen: string|null}} datos Datos ya validados
     * @returns {Promise<boolean>} true si la categoría existe
     */
    async actualizar(id, { nombre, descripcion, imagen }) {
        const [resultado] = await this.db.execute(
            'UPDATE categorias SET nombre_categoria = ?, descripcion = ?, imagen = ? WHERE id_categoria = ?',
            [nombre, descripcion, imagen, id]
        );
        return resultado.affectedRows > 0;
    }

    /**
     * Habilita o inhabilita una categoría; inhabilitada no sale en el menú.
     * @param {number} id Identificador de la categoría
     * @param {boolean} activo Estado nuevo
     * @returns {Promise<boolean>} true si la categoría existe
     */
    async cambiarEstado(id, activo) {
        const [resultado] = await this.db.execute('UPDATE categorias SET activo = ? WHERE id_categoria = ?', [
            activo ? 1 : 0,
            id
        ]);
        return resultado.affectedRows > 0;
    }

    /**
     * Borra una categoría sin productos.
     * @param {number} id Identificador de la categoría
     * @returns {Promise<boolean>} true si se borró
     */
    async eliminar(id) {
        const [resultado] = await this.db.execute('DELETE FROM categorias WHERE id_categoria = ?', [id]);
        return resultado.affectedRows > 0;
    }
}
