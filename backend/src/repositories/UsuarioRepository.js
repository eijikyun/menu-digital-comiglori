import { ConexionBD } from '../config/ConexionBD.js';

/** Consultas de la tabla usuarios. */
export class UsuarioRepository {
    db = ConexionBD.obtenerPool();

    /**
     * Busca un usuario por su correo junto con el nombre de su rol.
     * @param {string} email Correo del usuario
     * @returns {Promise<object|null>} El usuario o null si no existe
     */
    async buscarPorEmail(email) {
        const [filas] = await this.db.execute(
            `SELECT u.id_usuario, u.nombres, u.apellidos, u.telefono,
                    u.password_hash, u.activo, r.nombre_rol
             FROM usuarios u
             JOIN roles r ON r.id_rol = u.id_rol
             WHERE u.email = ?`,
            [email]
        );
        return filas[0] ?? null;
    }

    /**
     * Busca un usuario por su identificador.
     * @param {number} id Identificador del usuario
     * @returns {Promise<object|null>} Nombre, apellidos y teléfono, o null
     */
    async buscarPorId(id) {
        const [filas] = await this.db.execute(
            'SELECT id_usuario, nombres, apellidos, telefono FROM usuarios WHERE id_usuario = ?',
            [id]
        );
        return filas[0] ?? null;
    }

    /**
     * Registra un cliente nuevo con el rol Cliente.
     * @param {object} cliente Datos del cliente nuevo
     * @param {string} cliente.nombres Nombres del cliente
     * @param {string} cliente.apellidos Apellidos del cliente
     * @param {string} cliente.email Correo, único en la tabla
     * @param {string} cliente.telefono Celular de 10 dígitos
     * @param {string} cliente.passwordHash Hash bcrypt de la contraseña
     * @returns {Promise<number>} Identificador del usuario creado
     */
    async crearCliente({ nombres, apellidos, email, telefono, passwordHash }) {
        const [resultado] = await this.db.execute(
            `INSERT INTO usuarios (nombres, apellidos, email, password_hash, telefono, id_rol)
             SELECT ?, ?, ?, ?, ?, id_rol FROM roles WHERE nombre_rol = 'Cliente'`,
            [nombres, apellidos, email, passwordHash, telefono]
        );
        return resultado.insertId;
    }

    /**
     * Lista los usuarios de los roles pedidos, sin el hash de la contraseña.
     * @param {string[]} roles Roles a listar, por ejemplo ['Ventas', 'Cocina']
     * @returns {Promise<object[]>} Usuarios ordenados por rol y nombre
     */
    async listarPorRoles(roles) {
        const [filas] = await this.db.execute(
            `SELECT u.id_usuario AS id, u.nombres, u.apellidos, u.email, u.telefono,
                    u.activo = 1 AS activo, r.nombre_rol AS rol
             FROM usuarios u
             JOIN roles r ON r.id_rol = u.id_rol
             WHERE r.nombre_rol IN (${roles.map(() => '?').join(', ')})
             ORDER BY r.id_rol, u.nombres`,
            roles
        );
        return filas.map(f => ({ ...f, activo: Boolean(f.activo) }));
    }

    /**
     * Busca un usuario con su rol, sin el hash de la contraseña.
     * @param {number} id Identificador del usuario
     * @returns {Promise<object|null>} El usuario, o null si no existe
     */
    async buscarConRol(id) {
        const [filas] = await this.db.execute(
            `SELECT u.id_usuario AS id, u.nombres, u.apellidos, u.email, u.activo = 1 AS activo,
                    r.nombre_rol AS rol
             FROM usuarios u
             JOIN roles r ON r.id_rol = u.id_rol
             WHERE u.id_usuario = ?`,
            [id]
        );
        return filas[0] ? { ...filas[0], activo: Boolean(filas[0].activo) } : null;
    }

    /**
     * Guarda el hash de una contraseña nueva.
     * @param {number} id Identificador del usuario
     * @param {string} passwordHash Hash bcrypt de la contraseña nueva
     * @returns {Promise<void>}
     */
    async cambiarPassword(id, passwordHash) {
        await this.db.execute('UPDATE usuarios SET password_hash = ? WHERE id_usuario = ?', [passwordHash, id]);
    }

    /**
     * Bloquea o desbloquea a un usuario; bloqueado no puede iniciar sesión.
     * @param {number} id Identificador del usuario
     * @param {boolean} activo true para desbloquear, false para bloquear
     * @returns {Promise<void>}
     */
    async cambiarEstado(id, activo) {
        await this.db.execute('UPDATE usuarios SET activo = ? WHERE id_usuario = ?', [activo ? 1 : 0, id]);
    }
}
