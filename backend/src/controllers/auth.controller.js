import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UsuarioRepository } from '../repositories/UsuarioRepository.js';

const usuarios = new UsuarioRepository();

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TELEFONO = /^3[0-9]{9}$/;
const NOMBRE = /^[A-Za-zÁÉÍÓÚÑáéíóúñü ]{2,50}$/;

/**
 * Crea el token de sesión con los datos básicos del usuario.
 * @param {object} usuario Fila del usuario con su rol
 * @returns {{token: string, usuario: object}} Token y datos públicos
 */
function crearSesion(usuario) {
    const datos = { id: usuario.id_usuario, nombre: usuario.nombres, rol: usuario.nombre_rol };
    const token = jwt.sign(datos, process.env.JWT_SECRET, { expiresIn: '8h' });
    return { token, usuario: datos };
}

/**
 * Inicia sesión con correo y contraseña y devuelve un token con el rol del usuario.
 * @param {import('express').Request} req Petición con email y password en el cuerpo
 * @param {import('express').Response} res Respuesta con el token o el error
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function login(req, res, next) {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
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
        res.json(crearSesion(usuario));
    } catch (error) {
        next(error);
    }
}

/**
 * Registra una cuenta de cliente para pedir a domicilio o para recoger.
 * @param {import('express').Request} req Petición con nombres, apellidos, email, telefono y password
 * @param {import('express').Response} res Respuesta con la sesión ya iniciada
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function registro(req, res, next) {
    const datos = req.body || {};
    const nombres = String(datos.nombres ?? '').trim();
    const apellidos = String(datos.apellidos ?? '').trim();
    const email = String(datos.email ?? '').trim().toLowerCase();
    const telefono = String(datos.telefono ?? '').trim();
    const password = String(datos.password ?? '');

    // Validaciones con mensajes claros para cada campo
    if (!NOMBRE.test(nombres)) return res.status(400).json({ mensaje: 'Escribe tus nombres, solo letras' });
    if (!NOMBRE.test(apellidos)) return res.status(400).json({ mensaje: 'Escribe tus apellidos, solo letras' });
    if (!CORREO.test(email) || email.length > 150) return res.status(400).json({ mensaje: 'El correo no es válido' });
    if (!TELEFONO.test(telefono)) {
        return res.status(400).json({ mensaje: 'El celular debe tener 10 dígitos y empezar por 3' });
    }
    if (password.length < 8) {
        return res.status(400).json({ mensaje: 'La contraseña debe tener al menos 8 caracteres' });
    }

    try {
        if (await usuarios.buscarPorEmail(email)) {
            return res.status(409).json({ mensaje: 'Ya existe una cuenta con ese correo' });
        }
        const passwordHash = await bcrypt.hash(password, 10);
        await usuarios.crearCliente({ nombres, apellidos, email, telefono, passwordHash });
        const usuario = await usuarios.buscarPorEmail(email);
        res.status(201).json(crearSesion(usuario));
    } catch (error) {
        next(error);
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
