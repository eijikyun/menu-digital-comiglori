/**
 * Producto del menú, con los mismos atributos de la tabla productos y el nombre de su categoría.
 * El repositorio crea un Producto por cada fila que lee de la base de datos.
 */
export class Producto {
    /**
     * @param {object} datos Atributos del producto
     * @param {number} datos.id Identificador en la tabla productos
     * @param {string} datos.nombre Nombre único del producto
     * @param {string|null} datos.descripcion Texto corto para el menú
     * @param {string|null} datos.subcategoria Grupo dentro de la categoría, por ejemplo Rellenas
     * @param {'Arepa'|'Bebida'|'Simple'} datos.tipo Define las opciones que se ofrecen al pedir
     * @param {number} datos.precio Precio en pesos
     * @param {number} datos.stock Existencias disponibles
     * @param {string} datos.imagen Ruta de la foto dentro de assets/productos
     * @param {boolean} datos.activo false si el producto está inhabilitado
     * @param {number} datos.idCategoria Identificador de la categoría
     * @param {string} datos.categoria Nombre de la categoría
     */
    constructor({
        id,
        nombre,
        descripcion,
        subcategoria,
        tipo,
        precio,
        stock,
        imagen,
        activo,
        idCategoria,
        categoria
    }) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.subcategoria = subcategoria;
        this.tipo = tipo;
        this.precio = precio;
        this.stock = stock;
        this.imagen = imagen;
        this.activo = activo;
        this.idCategoria = idCategoria;
        this.categoria = categoria;
    }

    /**
     * Crea un Producto desde una fila de mysql2, donde el precio llega como texto y activo como 0 o 1.
     * @param {object} fila Fila devuelta por la consulta
     * @returns {Producto} Producto con precio numérico y activo booleano
     */
    static desdeFila(fila) {
        return new Producto({ ...fila, precio: Number(fila.precio), activo: Boolean(fila.activo) });
    }

    /**
     * Indica si el stock llegó al límite que se resalta en rojo.
     * @param {number} limite Unidades a partir de las cuales el stock es crítico
     * @returns {boolean} true si el stock es igual o menor al límite
     */
    tieneStockCritico(limite) {
        return this.stock <= limite;
    }
}
