import { ProductoRepository } from '../repositories/ProductoRepository.js';
import { validarProducto, aEntero, STOCK_MAXIMO } from '../validaciones/producto.validacion.js';

/**
 * Arma una respuesta de error con el primer mensaje como texto principal.
 * @param {number} estado Código HTTP
 * @param {Object<string, string>} errores Un mensaje por campo
 * @returns {{ok: false, estado: number, mensaje: string, errores: object}}
 */
function fallo(estado, errores) {
    const mensaje = Object.values(errores)[0] || 'No se pudo completar la acción';
    return { ok: false, estado, mensaje, errores };
}

/**
 * Reglas del módulo de productos. Lo usan la API JSON y las páginas del servidor,
 * así las dos aplican exactamente las mismas validaciones.
 */
export class ProductoService {
    repo = new ProductoRepository();

    /**
     * Consulta productos con filtros.
     * @param {object} filtros Texto, categoría y estado
     * @returns {Promise<object[]>} Productos que cumplen los filtros
     */
    listar(filtros) {
        return this.repo.listar(filtros);
    }

    /**
     * Lista las categorías del menú.
     * @returns {Promise<object[]>} Categorías activas
     */
    listarCategorias() {
        return this.repo.listarCategorias();
    }

    /**
     * Busca un producto por identificador.
     * @param {number} id Identificador del producto
     * @returns {Promise<object|null>} El producto o null
     */
    buscarPorId(id) {
        return this.repo.buscarPorId(id);
    }

    /**
     * Valida y crea un producto.
     * @param {object} cuerpo Datos escritos por el administrador
     * @returns {Promise<{ok: boolean, producto?: object, estado?: number, errores?: object}>}
     */
    async crear(cuerpo) {
        const { errores, datos } = validarProducto(cuerpo);
        const estado = await this.#revisarReglas(datos, errores, null);
        if (Object.keys(errores).length) return fallo(estado, errores);

        const id = await this.repo.crear(datos);
        return { ok: true, producto: await this.repo.buscarPorId(id) };
    }

    /**
     * Valida y reemplaza los datos de un producto existente.
     * @param {number} id Identificador del producto
     * @param {object} cuerpo Datos escritos por el administrador
     * @returns {Promise<{ok: boolean, producto?: object, estado?: number, errores?: object}>}
     */
    async actualizar(id, cuerpo) {
        if (!(await this.repo.buscarPorId(id))) return fallo(404, { id: 'El producto no existe' });

        const { errores, datos } = validarProducto(cuerpo);
        const estado = await this.#revisarReglas(datos, errores, id);
        if (Object.keys(errores).length) return fallo(estado, errores);

        await this.repo.actualizar(id, datos);
        return { ok: true, producto: await this.repo.buscarPorId(id) };
    }

    /**
     * Cambia las existencias: con delta suma o resta, con stock fija el valor.
     * @param {number} id Identificador del producto
     * @param {object} cuerpo Objeto con delta o con stock
     * @returns {Promise<{ok: boolean, producto?: object, estado?: number, errores?: object}>}
     */
    async cambiarStock(id, cuerpo) {
        if (!(await this.repo.buscarPorId(id))) return fallo(404, { id: 'El producto no existe' });

        const entrada = cuerpo && typeof cuerpo === 'object' ? cuerpo : {};
        const hayDelta = entrada.delta !== undefined;
        if (hayDelta === (entrada.stock !== undefined)) {
            return fallo(400, { stock: 'Envía solo delta para sumar o restar, o solo stock para fijar el valor' });
        }

        const error = hayDelta
            ? await this.#sumarStock(id, aEntero(entrada.delta))
            : await this.#fijarStock(id, aEntero(entrada.stock));
        return error ?? { ok: true, producto: await this.repo.buscarPorId(id) };
    }

    /**
     * Suma o resta unidades en una sola sentencia.
     * @param {number} id Identificador del producto
     * @param {number} delta Unidades a sumar o, si es negativo, a restar
     * @returns {Promise<object|null>} El error, o null si el cambio se aplicó
     */
    async #sumarStock(id, delta) {
        if (Number.isNaN(delta) || Math.abs(delta) > STOCK_MAXIMO) {
            return fallo(400, { stock: 'El cambio de stock debe ser un número entero' });
        }
        if (delta === 0) return fallo(400, { stock: 'El cambio de stock no puede ser 0' });
        if (!(await this.repo.ajustarStock(id, delta))) {
            return fallo(409, { stock: 'El stock no puede quedar por debajo de 0' });
        }
        return null;
    }

    /**
     * Fija las existencias en un valor exacto.
     * @param {number} id Identificador del producto
     * @param {number} stock Nuevo valor, cero o mayor
     * @returns {Promise<object|null>} El error, o null si el cambio se aplicó
     */
    async #fijarStock(id, stock) {
        if (Number.isNaN(stock) || stock < 0 || stock > STOCK_MAXIMO) {
            return fallo(400, { stock: `El stock debe ser un entero entre 0 y ${STOCK_MAXIMO}` });
        }
        await this.repo.fijarStock(id, stock);
        return null;
    }

    /**
     * Habilita o inhabilita un producto, sin borrarlo.
     * @param {number} id Identificador del producto
     * @param {unknown} activo true o false, también acepta 1, 0 y los textos true y false
     * @returns {Promise<{ok: boolean, producto?: object, estado?: number, errores?: object}>}
     */
    async cambiarEstado(id, activo) {
        if (!(await this.repo.buscarPorId(id))) return fallo(404, { id: 'El producto no existe' });

        const valor = { true: true, 1: true, false: false, 0: false }[String(activo)];
        if (valor === undefined) return fallo(400, { activo: 'El estado debe ser true o false' });

        await this.repo.cambiarEstado(id, valor);
        return { ok: true, producto: await this.repo.buscarPorId(id) };
    }

    /**
     * Borra un producto que nunca se vendió. Si ya tiene ventas se debe inhabilitar.
     * @param {number} id Identificador del producto
     * @returns {Promise<{ok: boolean, estado?: number, errores?: object}>}
     */
    async eliminar(id) {
        if (!(await this.repo.buscarPorId(id))) return fallo(404, { id: 'El producto no existe' });
        if ((await this.repo.contarVentas(id)) > 0) {
            return fallo(409, { id: 'El producto ya tiene ventas y no se puede borrar, inhabilítalo' });
        }
        await this.repo.eliminar(id);
        return { ok: true };
    }

    /**
     * Reglas que necesitan la base de datos: la categoría existe y el nombre no se repite.
     * @param {object} datos Datos ya limpios
     * @param {Object<string, string>} errores Se le agregan los errores encontrados
     * @param {number|null} idActual Producto que se está editando, para no compararlo consigo mismo
     * @returns {Promise<number>} 409 si el único error es un nombre repetido, 400 en los demás casos
     */
    async #revisarReglas(datos, errores, idActual) {
        if (!errores.idCategoria && !(await this.repo.existeCategoria(datos.idCategoria))) {
            errores.idCategoria = 'La categoría no existe';
        }
        let repetido = false;
        if (!errores.nombre) {
            const igual = await this.repo.buscarPorNombre(datos.nombre);
            if (igual && igual.id !== idActual) {
                errores.nombre = 'Ya existe un producto con ese nombre';
                repetido = true;
            }
        }
        return repetido && Object.keys(errores).length === 1 ? 409 : 400;
    }
}
