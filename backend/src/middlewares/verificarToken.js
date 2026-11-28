import jwt from 'jsonwebtoken';

// Revisa el token del encabezado Authorization antes de entrar a una ruta protegida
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
