import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UsuarioRepository } from '../repositories/UsuarioRepository.js';

const usuarios = new UsuarioRepository();

/**
 * Inicia sesión con correo y contraseña y devuelve un token con el rol del usuario.
 * @param {import('express').Request} req Petición con email y password en el cuerpo
 * @param {import('express').Response} res Respuesta con el token o el error
 */
export async function login(req, res) {
    const { email, password } = req.body || {};
    if (!email || !password) {
        return res.status(400).json({ mensaje: 'Escribe el correo y la contraseña' });
    }

    try {
        const usuario = await usuarios.buscarPorEmail(email.trim().toLowerCase());

        // El mismo mensaje para correo o contraseña incorrectos, sin dar pistas
        const valida = usuario && await bcrypt.compare(password, usuario.password_hash);
        if (!valida) {
            return res.status(401).json({ mensaje: 'Correo o contraseña incorrectos' });
        }
        if (!usuario.activo) {
            return res.status(403).json({ mensaje: 'El usuario está bloqueado' });
        }

        const datos = { id: usuario.id_usuario, nombre: usuario.nombres, rol: usuario.nombre_rol };
        const token = jwt.sign(datos, process.env.JWT_SECRET, { expiresIn: '8h' });
        res.json({ token, usuario: datos });
    } catch (error) {
        console.error('Error en el login:', error.message);
        res.status(500).json({ mensaje: 'No se pudo iniciar sesión, intenta de nuevo' });
    }
}

/**
 * Devuelve los datos del usuario que tiene la sesión abierta.
 * @param {import('express').Request} req Petición ya validada por verificarToken
 * @param {import('express').Response} res Respuesta con el usuario
 */
export function perfil(req, res) {
    res.json({ usuario: req.usuario });
}
