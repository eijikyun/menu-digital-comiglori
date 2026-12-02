import jwt from 'jsonwebtoken';

export const NOMBRE_COOKIE = 'sesion_gestion';

/**
 * Lee una cookie de la petición sin necesidad de otra librería.
 * @param {import('express').Request} req Petición con el encabezado Cookie
 * @param {string} nombre Nombre de la cookie
 * @returns {string|null} El valor o null si no existe
 */
function leerCookie(req, nombre) {
    for (const parte of (req.headers.cookie || '').split(';')) {
        const [clave, ...valor] = parte.trim().split('=');
        if (clave === nombre) return decodeURIComponent(valor.join('='));
    }
    return null;
}

/**
 * Protege las páginas del servidor: deja pasar solo al Administrador con la cookie de sesión.
 * Sin sesión válida redirige al formulario de ingreso, igual que haría un filtro de servlets.
 * @param {import('express').Request} req Petición con la cookie de sesión
 * @param {import('express').Response} res Respuesta que redirige si no hay sesión
 * @param {import('express').NextFunction} next Sigue a la página si la sesión es válida
 */
export function verificarCookie(req, res, next) {
    try {
        const usuario = jwt.verify(leerCookie(req, NOMBRE_COOKIE) || '', process.env.JWT_SECRET);
        if (usuario.rol !== 'Administrador') throw new Error('Rol sin permiso');
        req.usuario = usuario;
        next();
    } catch {
        res.redirect(303, '/gestion/ingreso');
    }
}
