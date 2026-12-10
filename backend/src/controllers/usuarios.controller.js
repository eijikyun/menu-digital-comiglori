import bcrypt from 'bcryptjs';
import { UsuarioRepository } from '../repositories/UsuarioRepository.js';

const usuarios = new UsuarioRepository();

const ROLES = ['Administrador', 'Ventas', 'Cocina', 'Cliente'];
const PERSONAL = ['Administrador', 'Ventas', 'Cocina'];

/**
 * Lee el identificador del usuario de la ruta.
 * @param {import('express').Request} req Petición con el parámetro id
 * @returns {number|null} El identificador, o null si no es un entero positivo
 */
function leerId(req) {
    const id = Number(req.params.id);
    return Number.isInteger(id) && id > 0 ? id : null;
}

/**
 * Pantalla A19: lista los usuarios de un rol, o todo el personal si no se indica rol.
 * Ejemplo: GET /api/v1/usuarios?rol=Ventas
 * @param {import('express').Request} req Petición con ?rol opcional
 * @param {import('express').Response} res Respuesta con los usuarios, sin contraseñas
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function listarUsuarios(req, res, next) {
    const rol = req.query.rol;
    if (rol !== undefined && !ROLES.includes(rol)) {
        return res.status(400).json({ mensaje: 'El rol debe ser Administrador, Ventas, Cocina o Cliente' });
    }
    try {
        res.json({ usuarios: await usuarios.listarPorRoles(rol ? [rol] : PERSONAL) });
    } catch (error) {
        next(error);
    }
}

/**
 * Pantallas A02 y A20: el Administrador pone una contraseña nueva a un usuario que la olvidó o que la debe cambiar.
 * @param {import('express').Request} req Petición con el id y { password }
 * @param {import('express').Response} res Respuesta con el resultado
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function cambiarPassword(req, res, next) {
    const id = leerId(req);
    if (!id) return res.status(400).json({ mensaje: 'El identificador del usuario no es válido' });
    const password = req.body?.password;
    if (typeof password !== 'string' || password.length < 8 || password.length > 72) {
        return res.status(400).json({ mensaje: 'La contraseña debe tener entre 8 y 72 caracteres' });
    }
    try {
        const usuario = await usuarios.buscarConRol(id);
        if (!usuario) return res.status(404).json({ mensaje: 'El usuario no existe' });
        await usuarios.cambiarPassword(id, await bcrypt.hash(password, 10));
        res.json({ mensaje: `Contraseña de ${usuario.nombres} actualizada` });
    } catch (error) {
        next(error);
    }
}

/**
 * Pantalla A21: bloquea o desbloquea a un usuario. Nadie puede bloquear su propia cuenta.
 * @param {import('express').Request} req Petición con el id y { activo: true|false }
 * @param {import('express').Response} res Respuesta con el usuario
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function cambiarEstadoUsuario(req, res, next) {
    const id = leerId(req);
    if (!id) return res.status(400).json({ mensaje: 'El identificador del usuario no es válido' });
    const activo = req.body?.activo;
    if (typeof activo !== 'boolean') return res.status(400).json({ mensaje: 'El campo activo debe ser true o false' });
    if (id === req.usuario.id && !activo) {
        return res.status(409).json({ mensaje: 'No puedes bloquear tu propia cuenta' });
    }
    try {
        if (!(await usuarios.buscarConRol(id))) return res.status(404).json({ mensaje: 'El usuario no existe' });
        await usuarios.cambiarEstado(id, activo);
        res.json({
            mensaje: activo ? 'Usuario desbloqueado' : 'Usuario bloqueado',
            usuario: await usuarios.buscarConRol(id)
        });
    } catch (error) {
        next(error);
    }
}
