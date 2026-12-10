import { ProductoService } from '../services/ProductoService.js';
import { listarImagenes, aEntero } from '../validaciones/producto.validacion.js';

const productos = new ProductoService();

/**
 * Lee el identificador de la ruta y responde 400 si no es un entero positivo.
 * @param {import('express').Request} req Petición con el parámetro id
 * @param {import('express').Response} res Respuesta para el error
 * @returns {number|null} El identificador, o null si ya se respondió con error
 */
function leerId(req, res) {
    const id = aEntero(req.params.id);
    if (Number.isNaN(id) || id < 1) {
        res.status(400).json({ mensaje: 'El identificador del producto no es válido' });
        return null;
    }
    return id;
}

/**
 * Envía el resultado del servicio: el JSON de éxito o el error con su código.
 * @param {import('express').Response} res Respuesta
 * @param {object} resultado Lo que devolvió ProductoService
 * @param {number} [estadoOk] Código si todo salió bien
 * @param {string} [mensajeOk] Texto de confirmación
 */
function responder(res, resultado, estadoOk = 200, mensajeOk = 'Listo') {
    if (!resultado.ok) {
        return res.status(resultado.estado).json({ mensaje: resultado.mensaje, errores: resultado.errores });
    }
    res.status(estadoOk).json({ mensaje: mensajeOk, producto: resultado.producto });
}

/**
 * Consulta pública del menú: solo productos activos, con filtro por texto y categoría.
 * Ejemplo: GET /api/v1/productos?q=arepa&categoria=1
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function listar(req, res, next) {
    try {
        const texto = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 100) : '';
        const idCategoria = req.query.categoria === undefined ? null : aEntero(req.query.categoria);
        if (Number.isNaN(idCategoria)) {
            return res.status(400).json({ mensaje: 'La categoría debe ser un número' });
        }
        res.json({ productos: await productos.listar({ texto, idCategoria, estado: 'activos' }) });
    } catch (error) {
        next(error);
    }
}

/**
 * Consulta del administrador: todos los productos, también los inhabilitados.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function listarTodos(req, res, next) {
    try {
        const estado = ['activos', 'inactivos', 'todos'].includes(req.query.estado) ? req.query.estado : 'todos';
        res.json({ productos: await productos.listar({ estado }) });
    } catch (error) {
        next(error);
    }
}

/**
 * Consulta pública de un producto activo.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function obtener(req, res, next) {
    const id = leerId(req, res);
    if (id === null) return;
    try {
        const producto = await productos.buscarPorId(id);
        if (!producto || !producto.activo) {
            return res.status(404).json({ mensaje: 'El producto no existe' });
        }
        res.json({ producto });
    } catch (error) {
        next(error);
    }
}

/**
 * Lista las categorías del menú para los filtros y los formularios.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function listarCategorias(req, res, next) {
    try {
        res.json({ categorias: await productos.listarCategorias() });
    } catch (error) {
        next(error);
    }
}

/**
 * Lista las imágenes que el administrador puede asignar a un producto.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 */
export function listarImagenesDisponibles(req, res) {
    res.json({ imagenes: listarImagenes() });
}

/**
 * Crea un producto nuevo (RF-06).
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function crear(req, res, next) {
    try {
        responder(res, await productos.crear(req.body), 201, 'Producto creado');
    } catch (error) {
        next(error);
    }
}

/**
 * Reemplaza los datos de un producto.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function actualizar(req, res, next) {
    const id = leerId(req, res);
    if (id === null) return;
    try {
        responder(res, await productos.actualizar(id, req.body), 200, 'Producto actualizado');
    } catch (error) {
        next(error);
    }
}

/**
 * Suma, resta o fija el stock de un producto (RF-07).
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function cambiarStock(req, res, next) {
    const id = leerId(req, res);
    if (id === null) return;
    try {
        responder(res, await productos.cambiarStock(id, req.body), 200, 'Stock actualizado');
    } catch (error) {
        next(error);
    }
}

/**
 * Habilita o inhabilita un producto sin borrarlo (RF-08).
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function cambiarEstado(req, res, next) {
    const id = leerId(req, res);
    if (id === null) return;
    try {
        responder(res, await productos.cambiarEstado(id, req.body?.activo), 200, 'Estado actualizado');
    } catch (error) {
        next(error);
    }
}

/**
 * Borra un producto que nunca se vendió.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function eliminar(req, res, next) {
    const id = leerId(req, res);
    if (id === null) return;
    try {
        responder(res, await productos.eliminar(id), 200, 'Producto eliminado');
    } catch (error) {
        next(error);
    }
}
