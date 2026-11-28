import jwt from 'jsonwebtoken';

/**
 * Revisa el token del encabezado Authorization antes de entrar a una ruta protegida.
 * Si es válido, deja los datos del usuario en req.usuario.
 * @param {import('express').Request} req Petición con Authorization: Bearer token
 * @param {import('express').Response} res Respuesta de error si no hay sesión
 * @param {import('express').NextFunction} next Sigue a la ruta si el token es válido
 */
export function verificarToken(req, res, next) {
    const encabezado = req.headers.authorization || '';
    const token = encabezado.startsWith('Bearer ') ? encabezado.slice(7) : null;
    if (!token) {
        return res.status(401).json({ mensaje: 'Debes iniciar sesión' });
    }
    try {
        req.usuario = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch {
        res.status(401).json({ mensaje: 'La sesión venció, ingresa de nuevo' });
    }
}
