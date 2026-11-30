import mysql from 'mysql2/promise';
import 'dotenv/config';

/** Una sola conexión compartida a menu_digital_db para toda la aplicación. */
export class ConexionBD {
    static #pool = null;

    /**
     * Devuelve el pool de conexiones y lo crea la primera vez.
     * @returns {import('mysql2/promise').Pool}
     */
    static obtenerPool() {
        if (!ConexionBD.#pool) {
            ConexionBD.#pool = mysql.createPool({
                host: process.env.DB_HOST || 'localhost',
                port: Number(process.env.DB_PORT) || 3306,
                user: process.env.DB_USER,
                password: process.env.DB_PASS,
                database: process.env.DB_NAME || 'menu_digital_db',
                connectionLimit: 10
            });
        }
        return ConexionBD.#pool;
    }
}
