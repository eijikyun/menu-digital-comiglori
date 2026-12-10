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
}
