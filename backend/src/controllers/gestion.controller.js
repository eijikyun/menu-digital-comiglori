import { ProductoService } from '../services/ProductoService.js';
import { listarImagenes, aEntero, TIPOS, STOCK_CRITICO } from '../validaciones/producto.validacion.js';
import { verificarCredenciales, crearSesion } from './auth.controller.js';
import { NOMBRE_COOKIE } from '../middlewares/verificarCookie.js';

const productos = new ProductoService();

// Los avisos se piden por código, así nunca se muestra en la página un texto escrito por otra persona
const AVISOS = {
    creado: 'Producto creado',
    actualizado: 'Producto actualizado',
    stock: 'Stock actualizado',
    estado: 'Estado actualizado',
    eliminado: 'Producto eliminado'
};

const VALORES_VACIOS = {
    nombre: '',
    descripcion: '',
    subcategoria: '',
    tipo: 'Simple',
    precio: '',
    stock: '0',
    imagen: '',
    idCategoria: ''
};

/**
 * Lee el identificador de la ruta.
 * @param {import('express').Request} req Petición con el parámetro id
 * @returns {number} El entero o NaN
 */
const leerId = req => aEntero(req.params.id);

/**
 * Muestra el formulario de ingreso del Administrador. Equivale al doGet de un servlet de login.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 */
export function mostrarIngreso(req, res) {
    res.render('ingreso', { titulo: 'Ingreso', usuario: null, error: null, email: '' });
}

/**
 * Procesa el formulario de ingreso con POST y guarda el token en una cookie que JavaScript no puede leer.
 * SameSite Strict evita que otro sitio envíe formularios con la sesión del administrador.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function procesarIngreso(req, res, next) {
    const email = typeof req.body.email === 'string' ? req.body.email : '';
    try {
        const resultado = await verificarCredenciales(email, req.body.password);
        if (!resultado.usuario) {
            return res.status(resultado.estado).render('ingreso', {
                titulo: 'Ingreso',
                usuario: null,
                error: resultado.mensaje,
                email
            });
        }
        if (resultado.usuario.nombre_rol !== 'Administrador') {
            return res.status(403).render('ingreso', {
                titulo: 'Ingreso',
                usuario: null,
                error: 'Esta página es solo para el Administrador',
                email
            });
        }
        res.cookie(NOMBRE_COOKIE, crearSesion(resultado.usuario).token, {
            httpOnly: true,
            sameSite: 'strict',
            secure: process.env.NODE_ENV === 'production',
            maxAge: 8 * 60 * 60 * 1000
        });
        res.redirect(303, '/gestion/productos');
    } catch (error) {
        next(error);
    }
}

/**
 * Cierra la sesión borrando la cookie.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 */
export function salir(req, res) {
    res.clearCookie(NOMBRE_COOKIE);
    res.redirect(303, '/gestion/ingreso');
}

/**
 * Arma los datos de la lista de productos y la dibuja. Los filtros llegan por GET en la dirección.
 * @param {import('express').Request} req Petición con q, categoria y estado en la dirección
 * @param {import('express').Response} res Respuesta
 * @param {object} [extra] Aviso o error que se muestra arriba de la tabla
 * @param {number} [estadoHttp] Código de la respuesta
 */
async function dibujarLista(req, res, extra = {}, estadoHttp = 200) {
    const texto = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 100) : '';
    const idCategoria = aEntero(req.query.categoria);
    const estado = ['activos', 'inactivos', 'todos'].includes(req.query.estado) ? req.query.estado : 'todos';

    const categoria = Number.isNaN(idCategoria) ? null : idCategoria;

    res.status(estadoHttp).render('productos', {
        titulo: 'Productos',
        usuario: req.usuario,
        stockCritico: STOCK_CRITICO,
        productos: await productos.listar({ texto, idCategoria: categoria, estado }),
        categorias: await productos.listarCategorias(),
        filtros: { q: texto, categoria: categoria ? String(categoria) : '', estado },
        aviso: AVISOS[req.query.aviso] || null,
        error: null,
        ...extra
    });
}

/**
 * Muestra la tabla de productos con el formulario de búsqueda por GET (consulta).
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function mostrarLista(req, res, next) {
    try {
        await dibujarLista(req, res);
    } catch (error) {
        next(error);
    }
}

/**
 * Dibuja el formulario de producto, vacío para crear o con los datos para editar.
 * @param {import('express').Response} res Respuesta
 * @param {object} datos Producto, valores escritos, errores por campo y código HTTP
 * @param {object} datos.usuario Administrador con la sesión abierta
 * @param {object|null} [datos.producto] Producto que se edita, o null si se crea
 * @param {object} datos.valores Valores que se muestran en los campos
 * @param {Object<string, string>} [datos.errores] Un mensaje por campo incorrecto
 * @param {number} [datos.estadoHttp] Código de la respuesta
 */
async function dibujarFormulario(res, { usuario, producto = null, valores, errores = {}, estadoHttp = 200 }) {
    res.status(estadoHttp).render('producto-formulario', {
        titulo: producto ? 'Editar producto' : 'Nuevo producto',
        usuario,
        producto,
        valores,
        errores,
        categorias: await productos.listarCategorias(),
        imagenes: listarImagenes(),
        tipos: TIPOS
    });
}

/**
 * Muestra el formulario vacío para registrar un producto (RF-06).
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function mostrarNuevo(req, res, next) {
    try {
        await dibujarFormulario(res, { usuario: req.usuario, valores: VALORES_VACIOS });
    } catch (error) {
        next(error);
    }
}

/**
 * Recibe el formulario de producto nuevo con POST. Si hay errores vuelve a mostrarlo con los datos escritos.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function procesarNuevo(req, res, next) {
    try {
        const resultado = await productos.crear(req.body);
        if (resultado.ok) return res.redirect(303, '/gestion/productos?aviso=creado');
        await dibujarFormulario(res, {
            usuario: req.usuario,
            valores: req.body,
            errores: resultado.errores,
            estadoHttp: resultado.estado
        });
    } catch (error) {
        next(error);
    }
}

/**
 * Muestra el formulario con los datos actuales del producto.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function mostrarEditar(req, res, next) {
    try {
        const producto = await productos.buscarPorId(leerId(req));
        if (!producto) return res.status(404).render('error', { titulo: 'No encontrado', usuario: req.usuario });
        await dibujarFormulario(res, {
            usuario: req.usuario,
            producto,
            valores: {
                ...producto,
                idCategoria: producto.idCategoria,
                subcategoria: producto.subcategoria ?? '',
                descripcion: producto.descripcion ?? ''
            }
        });
    } catch (error) {
        next(error);
    }
}

/**
 * Recibe los cambios del producto con POST.
 * @param {import('express').Request} req Petición de Express
 * @param {import('express').Response} res Respuesta de Express
 * @param {import('express').NextFunction} next Pasa el error al manejador común
 */
export async function procesarEditar(req, res, next) {
    try {
        const id = leerId(req);
        const resultado = await productos.actualizar(id, req.body);
        if (resultado.ok) return res.redirect(303, '/gestion/productos?aviso=actualizado');
        if (resultado.estado === 404) {
            return res.status(404).render('error', { titulo: 'No encontrado', usuario: req.usuario });
        }
        await dibujarFormulario(res, {
            usuario: req.usuario,
            producto: await productos.buscarPorId(id),
            valores: req.body,
            errores: resultado.errores,
            estadoHttp: resultado.estado
        });
    } catch (error) {
        next(error);
    }
}

/**
 * Ejecuta una acción de la tabla (stock, estado o eliminar) y vuelve a la lista.
 * @param {Function} accion Recibe el identificador y devuelve el resultado del servicio
 * @param {string} codigoAviso Código del aviso si todo sale bien
 * @returns {import('express').RequestHandler} Manejador de la ruta
 */
function accionDeLista(accion, codigoAviso) {
    return async (req, res, next) => {
        try {
            const resultado = await accion(leerId(req), req.body);
            if (resultado.ok) return res.redirect(303, `/gestion/productos?aviso=${codigoAviso}`);
            await dibujarLista(req, res, { error: resultado.mensaje }, resultado.estado);
        } catch (error) {
            next(error);
        }
    };
}

export const procesarStock = accionDeLista((id, cuerpo) => productos.cambiarStock(id, cuerpo), 'stock');
export const procesarEstado = accionDeLista((id, cuerpo) => productos.cambiarEstado(id, cuerpo.activo), 'estado');
export const procesarEliminar = accionDeLista(id => productos.eliminar(id), 'eliminado');
