import { ConexionBD } from '../config/ConexionBD.js';

// Consultas de la tabla usuarios
export class UsuarioRepository {
    db = ConexionBD.obtenerPool();

    /**
     * Busca un usuario por su correo junto con el nombre de su rol.
     * @param {string} email Correo del usuario
     * @returns {Promise<object|null>} El usuario o null si no existe
     */
    async buscarPorEmail(email) {
        const [filas] = await this.db.execute(
            `SELECT u.id_usuario, u.nombres, u.password_hash, u.activo, r.nombre_rol
             FROM usuarios u
             JOIN roles r ON r.id_rol = u.id_rol
             WHERE u.email = ?`,
            [email]
        );
        return filas[0] ?? null;
    }
}
