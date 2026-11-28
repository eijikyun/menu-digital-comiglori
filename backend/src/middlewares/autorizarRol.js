/**
 * Deja pasar solo a los usuarios con alguno de los roles indicados.
 * @param {...string} roles Roles permitidos, por ejemplo 'Ventas'
 * @returns {import('express').RequestHandler} Middleware de Express
 */
export function autorizarRol(...roles) {
    return (req, res, next) => {
        if (!req.usuario || !roles.includes(req.usuario.rol)) {
            return res.status(403).json({ mensaje: 'No tienes permiso para esta acción' });
        }
        next();
    };
}
