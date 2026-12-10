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
export function crearSesion(usuario) {
    const datos = { id: usuario.id_usuario, nombre: usuario.nombres, rol: usuario.nombre_rol };
    const token = jwt.sign(datos, process.env.JWT_SECRET, { expiresIn: '8h' });
    return { token, usuario: datos };
}

/**
 * Comprueba el correo y la contraseña. La usan el login de la API y el de las páginas del servidor.
 * @param {unknown} email Correo escrito por el usuario
 * @param {unknown} password Contraseña escrita por el usuario
 * @returns {Promise<{usuario?: object, estado?: number, mensaje?: string}>} El usuario o el error con su código
 */
export async function verificarCredenciales(email, password) {
    if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
        return { estado: 400, mensaje: 'Escribe el correo y la contraseña' };
    }
    const usuario = await usuarios.buscarPorEmail(email.trim().toLowerCase());

    // El mismo mensaje para correo o contraseña incorrectos, sin dar pistas
    const valida = usuario && (await bcrypt.compare(password, usuario.password_hash));
    if (!valida) {
        return { estado: 401, mensaje: 'Error en la autenticación: correo o contraseña incorrectos' };
    }
    if (!usuario.activo) {
        return { estado: 403, mensaje: 'El usuario está bloqueado' };
    }
    return { usuario };
}

/**
 * Inicia sesión con correo y contraseña y devuelve un token con el rol del usuario.
 * @param {import('express').Request} req Petición con email y password en el cuerpo
 * @param {import('express').Response} res Respuesta con el token o el error
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function login(req, res, next) {
    const { email, password } = req.body || {};
    try {
        const resultado = await verificarCredenciales(email, password);
        if (!resultado.usuario) {
            return res.status(resultado.estado).json({ mensaje: resultado.mensaje });
        }
        res.json({ mensaje: 'Autenticación satisfactoria', ...crearSesion(resultado.usuario) });
    } catch (error) {
        next(error);
    }
}

/**
 * Lee los datos del registro sin espacios sobrantes y con el correo en minúsculas.
 * @param {object} datos Cuerpo de la petición
 * @returns {{nombres: string, apellidos: string, email: string, telefono: string, password: string}} Datos limpios
 */
function leerDatosDeRegistro(datos) {
    return {
        nombres: String(datos.nombres ?? '').trim(),
        apellidos: String(datos.apellidos ?? '').trim(),
        email: String(datos.email ?? '')
            .trim()
            .toLowerCase(),
        telefono: String(datos.telefono ?? '').trim(),
        password: String(datos.password ?? '')
    };
}

/**
 * Valida los datos del registro en orden y devuelve el mensaje del primer error.
 * @param {{nombres: string, apellidos: string, email: string, telefono: string, password: string}} datos Datos limpios
 * @returns {string|null} Mensaje claro para el campo con error, o null si todo es válido
 */
function validarDatosDeRegistro({ nombres, apellidos, email, telefono, password }) {
    if (!NOMBRE.test(nombres)) return 'Escribe tus nombres, solo letras';
    if (!NOMBRE.test(apellidos)) return 'Escribe tus apellidos, solo letras';
    if (!CORREO.test(email) || email.length > 150) return 'El correo no es válido';
    if (!TELEFONO.test(telefono)) return 'El celular debe tener 10 dígitos y empezar por 3';
    if (password.length < 8) return 'La contraseña debe tener al menos 8 caracteres';
    return null;
}

/**
 * Registra una cuenta de cliente para pedir a domicilio o para recoger.
 * @param {import('express').Request} req Petición con nombres, apellidos, email, telefono y password
 * @param {import('express').Response} res Respuesta con la sesión ya iniciada
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function registro(req, res, next) {
    const { nombres, apellidos, email, telefono, password } = leerDatosDeRegistro(req.body || {});

    // Validaciones con mensajes claros para cada campo
    const mensaje = validarDatosDeRegistro({ nombres, apellidos, email, telefono, password });
    if (mensaje) return res.status(400).json({ mensaje });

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
