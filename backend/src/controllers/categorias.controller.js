import { CategoriaRepository } from '../repositories/CategoriaRepository.js';

const categorias = new CategoriaRepository();

const NOMBRE = /^[A-Za-zÁÉÍÓÚÑáéíóúñü0-9 ]{2,50}$/;
const IMAGEN = /^\.\/assets\/[A-Za-z0-9/_.-]{1,240}$/;

/**
 * Lee el identificador de la categoría de la ruta.
 * @param {import('express').Request} req Petición con el parámetro id
 * @returns {number|null} El identificador, o null si no es un entero positivo
 */
function leerId(req) {
    const id = Number(req.params.id);
    return Number.isInteger(id) && id > 0 ? id : null;
}

/**
 * Limpia y valida el nombre, la descripción y la imagen de una categoría.
 * @param {object} datos Cuerpo de la petición
 * @returns {{categoria?: object, mensaje?: string}} La categoría limpia, o el mensaje del primer error
 */
function leerCategoria(datos) {
    const nombre = String(datos.nombre ?? '').trim();
    const descripcion = datos.descripcion ? String(datos.descripcion).trim() : null;
    const imagen = datos.imagen ? String(datos.imagen).trim() : null;
    if (!NOMBRE.test(nombre)) return { mensaje: 'El nombre debe tener entre 2 y 50 letras o números' };
    if (descripcion && descripcion.length > 150) return { mensaje: 'La descripción tiene máximo 150 caracteres' };
    if (imagen && !IMAGEN.test(imagen)) return { mensaje: 'La imagen debe estar en la carpeta ./assets' };
    return { categoria: { nombre, descripcion, imagen } };
}

/**
 * Lista las categorías activas del menú, para el cliente.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta con las categorías
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function listarCategorias(req, res, next) {
    try {
        res.json({ categorias: await categorias.listar(true) });
    } catch (error) {
        next(error);
    }
}

/**
 * Lista todas las categorías, también las inhabilitadas, para el Administrador.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta con las categorías
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function listarTodasLasCategorias(req, res, next) {
    try {
        res.json({ categorias: await categorias.listar(false) });
    } catch (error) {
        next(error);
    }
}

/**
 * Crea una categoría nueva del menú.
 * @param {import('express').Request} req Petición con nombre, descripcion e imagen
 * @param {import('express').Response} res Respuesta con la categoría creada
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function crearCategoria(req, res, next) {
    const { categoria, mensaje } = leerCategoria(req.body || {});
    if (mensaje) return res.status(400).json({ mensaje });
    try {
        if (await categorias.nombreEnUso(categoria.nombre)) {
            return res.status(409).json({ mensaje: 'Ya existe una categoría con ese nombre' });
        }
        const id = await categorias.crear(categoria);
        res.status(201).json({ mensaje: 'Categoría creada', categoria: await categorias.buscarPorId(id) });
    } catch (error) {
        next(error);
    }
}

/**
 * Cambia el nombre, la descripción o la imagen de una categoría.
 * @param {import('express').Request} req Petición con el id y los datos nuevos
 * @param {import('express').Response} res Respuesta con la categoría actualizada
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function actualizarCategoria(req, res, next) {
    const id = leerId(req);
    if (!id) return res.status(400).json({ mensaje: 'El identificador de la categoría no es válido' });
    const { categoria, mensaje } = leerCategoria(req.body || {});
    if (mensaje) return res.status(400).json({ mensaje });
    try {
        if (!(await categorias.buscarPorId(id))) return res.status(404).json({ mensaje: 'La categoría no existe' });
        if (await categorias.nombreEnUso(categoria.nombre, id)) {
            return res.status(409).json({ mensaje: 'Ya existe una categoría con ese nombre' });
        }
        await categorias.actualizar(id, categoria);
        res.json({ mensaje: 'Categoría actualizada', categoria: await categorias.buscarPorId(id) });
    } catch (error) {
        next(error);
    }
}

/**
 * Habilita o inhabilita una categoría; inhabilitada, sus productos no salen en el menú.
 * @param {import('express').Request} req Petición con el id y { activo: true|false }
 * @param {import('express').Response} res Respuesta con la categoría
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function cambiarEstadoCategoria(req, res, next) {
    const id = leerId(req);
    if (!id) return res.status(400).json({ mensaje: 'El identificador de la categoría no es válido' });
    const activo = req.body?.activo;
    if (typeof activo !== 'boolean') return res.status(400).json({ mensaje: 'El campo activo debe ser true o false' });
    try {
        if (!(await categorias.cambiarEstado(id, activo))) {
            return res.status(404).json({ mensaje: 'La categoría no existe' });
        }
        res.json({
            mensaje: activo ? 'Categoría habilitada' : 'Categoría inhabilitada',
            categoria: await categorias.buscarPorId(id)
        });
    } catch (error) {
        next(error);
    }
}

/**
 * Elimina una categoría. Si todavía tiene productos no se deja borrar.
 * @param {import('express').Request} req Petición con el id
 * @param {import('express').Response} res Respuesta con el resultado
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function eliminarCategoria(req, res, next) {
    const id = leerId(req);
    if (!id) return res.status(400).json({ mensaje: 'El identificador de la categoría no es válido' });
    try {
        const categoria = await categorias.buscarPorId(id);
        if (!categoria) return res.status(404).json({ mensaje: 'La categoría no existe' });
        if (categoria.productos > 0) {
            return res.status(409).json({
                mensaje: 'La categoría tiene productos: muévelos o elimínalos antes, o inhabilita la categoría'
            });
        }
        await categorias.eliminar(id);
        res.json({ mensaje: 'Categoría eliminada' });
    } catch (error) {
        next(error);
    }
}
