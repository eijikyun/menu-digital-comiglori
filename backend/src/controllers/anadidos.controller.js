import { AnadidoRepository } from '../repositories/AnadidoRepository.js';
import { ProductoRepository } from '../repositories/ProductoRepository.js';
import { aEntero } from '../validaciones/producto.validacion.js';

const anadidos = new AnadidoRepository();
const productos = new ProductoRepository();

const NOMBRE = /^[A-Za-zÁÉÍÓÚÑáéíóúñü ]{2,40}$/;
const MAX_PRECIO = 1000000;

/**
 * Lee un identificador entero positivo.
 * @param {unknown} valor Valor de la ruta o del cuerpo
 * @returns {number|null} El identificador, o null si no es válido
 */
function leerId(valor) {
    const id = Number(valor);
    return Number.isInteger(id) && id > 0 ? id : null;
}

/**
 * Limpia y valida el nombre y el precio de un añadido.
 * @param {object} datos Cuerpo de la petición
 * @returns {{anadido?: {nombre: string, precio: number}, mensaje?: string}} El añadido limpio, o el error
 */
function leerAnadido(datos) {
    const nombre = String(datos.nombre ?? '').trim();
    const precio = aEntero(datos.precio);
    if (!NOMBRE.test(nombre)) return { mensaje: 'El nombre debe tener entre 2 y 40 letras' };
    if (Number.isNaN(precio) || precio <= 0 || precio > MAX_PRECIO) {
        return { mensaje: 'El precio debe ser un número entero en pesos, mayor que 0' };
    }
    return { anadido: { nombre, precio } };
}

/**
 * Lista todos los añadidos con cuántos productos los usan.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta con los añadidos
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function listarAnadidos(req, res, next) {
    try {
        res.json({ anadidos: await anadidos.listar() });
    } catch (error) {
        next(error);
    }
}

/**
 * Crea un añadido nuevo, por ejemplo +Huevo.
 * @param {import('express').Request} req Petición con nombre y precio
 * @param {import('express').Response} res Respuesta con el añadido creado
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function crearAnadido(req, res, next) {
    const { anadido, mensaje } = leerAnadido(req.body || {});
    if (mensaje) return res.status(400).json({ mensaje });
    try {
        if (await anadidos.nombreEnUso(anadido.nombre)) {
            return res.status(409).json({ mensaje: 'Ya existe un añadido con ese nombre' });
        }
        const id = await anadidos.crear(anadido);
        res.status(201).json({ mensaje: 'Añadido creado', anadido: await anadidos.buscarPorId(id) });
    } catch (error) {
        next(error);
    }
}

/**
 * Cambia el nombre o el precio de un añadido. Los pedidos ya hechos conservan el precio que se cobró.
 * @param {import('express').Request} req Petición con el id, nombre y precio
 * @param {import('express').Response} res Respuesta con el añadido actualizado
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function actualizarAnadido(req, res, next) {
    const id = leerId(req.params.id);
    if (!id) return res.status(400).json({ mensaje: 'El identificador del añadido no es válido' });
    const { anadido, mensaje } = leerAnadido(req.body || {});
    if (mensaje) return res.status(400).json({ mensaje });
    try {
        if (!(await anadidos.buscarPorId(id))) return res.status(404).json({ mensaje: 'El añadido no existe' });
        if (await anadidos.nombreEnUso(anadido.nombre, id)) {
            return res.status(409).json({ mensaje: 'Ya existe un añadido con ese nombre' });
        }
        await anadidos.actualizar(id, anadido);
        res.json({ mensaje: 'Añadido actualizado', anadido: await anadidos.buscarPorId(id) });
    } catch (error) {
        next(error);
    }
}

/**
 * Habilita o inhabilita un añadido; inhabilitado no se ofrece ni se cobra.
 * @param {import('express').Request} req Petición con el id y { activo: true|false }
 * @param {import('express').Response} res Respuesta con el añadido
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function cambiarEstadoAnadido(req, res, next) {
    const id = leerId(req.params.id);
    if (!id) return res.status(400).json({ mensaje: 'El identificador del añadido no es válido' });
    const activo = req.body?.activo;
    if (typeof activo !== 'boolean') return res.status(400).json({ mensaje: 'El campo activo debe ser true o false' });
    try {
        if (!(await anadidos.cambiarEstado(id, activo))) {
            return res.status(404).json({ mensaje: 'El añadido no existe' });
        }
        res.json({
            mensaje: activo ? 'Añadido habilitado' : 'Añadido inhabilitado',
            anadido: await anadidos.buscarPorId(id)
        });
    } catch (error) {
        next(error);
    }
}

/**
 * Elimina un añadido y lo quita de los productos que lo tenían.
 * @param {import('express').Request} req Petición con el id
 * @param {import('express').Response} res Respuesta con el resultado
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function eliminarAnadido(req, res, next) {
    const id = leerId(req.params.id);
    if (!id) return res.status(400).json({ mensaje: 'El identificador del añadido no es válido' });
    try {
        if (!(await anadidos.eliminar(id))) return res.status(404).json({ mensaje: 'El añadido no existe' });
        res.json({ mensaje: 'Añadido eliminado' });
    } catch (error) {
        next(error);
    }
}

/**
 * Lista los añadidos activos de un producto, para la pantalla ¿Cómo lo quieres?
 * @param {import('express').Request} req Petición con el id del producto
 * @param {import('express').Response} res Respuesta con los añadidos
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function listarAnadidosDeProducto(req, res, next) {
    const id = leerId(req.params.id);
    if (!id) return res.status(400).json({ mensaje: 'El identificador del producto no es válido' });
    try {
        if (!(await productos.buscarPorId(id))) return res.status(404).json({ mensaje: 'El producto no existe' });
        res.json({ anadidos: await anadidos.listarDeProducto(id, true) });
    } catch (error) {
        next(error);
    }
}

/**
 * Define qué añadidos tiene un producto; reemplaza la lista anterior.
 * Ejemplo: PUT /api/v1/productos/1/anadidos con { "anadidos": [1, 2] }
 * @param {import('express').Request} req Petición con el id del producto y la lista de añadidos
 * @param {import('express').Response} res Respuesta con los añadidos del producto
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function asignarAnadidos(req, res, next) {
    const id = leerId(req.params.id);
    if (!id) return res.status(400).json({ mensaje: 'El identificador del producto no es válido' });
    const lista = req.body?.anadidos;
    const ids = Array.isArray(lista) ? [...new Set(lista.map(leerId))] : [null];
    if (ids.includes(null) || ids.length > 20) {
        return res.status(400).json({ mensaje: 'anadidos debe ser una lista de hasta 20 identificadores' });
    }
    try {
        if (!(await productos.buscarPorId(id))) return res.status(404).json({ mensaje: 'El producto no existe' });
        if ((await anadidos.contarExistentes(ids)) !== ids.length) {
            return res.status(400).json({ mensaje: 'Uno de los añadidos no existe' });
        }
        await anadidos.asignarAProducto(id, ids);
        res.json({
            mensaje: 'Añadidos del producto actualizados',
            anadidos: await anadidos.listarDeProducto(id, false)
        });
    } catch (error) {
        next(error);
    }
}
