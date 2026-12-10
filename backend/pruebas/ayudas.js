import { randomBytes } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { crearApp } from '../src/app.js';
import { ConexionBD } from '../src/config/ConexionBD.js';

// Ayudas comunes de las pruebas de categorías, añadidos, usuarios y pagos.
// Todo lo que crean lleva un prefijo propio y se borra al terminar.

export const db = ConexionBD.obtenerPool();
const claveTemporal = randomBytes(9).toString('hex');

/**
 * Prepara un entorno de pruebas con su servidor en un puerto libre y su prefijo de datos.
 * @param {string} prefijo Prefijo de los correos y nombres temporales, por ejemplo 'zz.pagos'
 * @returns {object} Funciones para iniciar, llamar a la API, crear usuarios y terminar
 */
export function crearEntorno(prefijo) {
    const sufijo = randomBytes(3).toString('hex');
    let servidor;
    let base;
    let contador = 0;

    /**
     * Devuelve una IP distinta en cada llamada, para no chocar con los límites por IP.
     * @returns {string} Dirección falsa para X-Forwarded-For
     */
    function ipNueva() {
        contador += 1;
        return `10.40.${contador >> 8}.${contador % 256}`;
    }

    return {
        sufijo,
        claveTemporal,

        /** Inicia el servidor de pruebas. */
        async iniciar() {
            const app = crearApp();
            app.set('trust proxy', 'loopback');
            servidor = app.listen(0);
            base = `http://localhost:${servidor.address().port}`;
        },

        /** Cierra el servidor de pruebas. */
        async terminar() {
            await new Promise(resolver => servidor.close(resolver));
        },

        /**
         * Hace una petición a la API.
         * @param {string} metodo Método HTTP
         * @param {string} ruta Ruta después de /api/v1
         * @param {object} [cuerpo] Cuerpo en JSON
         * @param {string|null} [token] Token de sesión
         * @param {object} [extra] Encabezados adicionales
         * @returns {Promise<{estado: number, datos: object}>} Código y cuerpo de la respuesta
         */
        async llamar(metodo, ruta, cuerpo, token = null, extra = {}) {
            const encabezados = { 'Content-Type': 'application/json', 'X-Forwarded-For': ipNueva(), ...extra };
            if (token) encabezados.Authorization = `Bearer ${token}`;
            const respuesta = await fetch(`${base}/api/v1${ruta}`, {
                method: metodo,
                headers: encabezados,
                body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo)
            });
            return { estado: respuesta.status, datos: await respuesta.json().catch(() => ({})) };
        },

        /**
         * Crea un usuario temporal con un rol y devuelve su token de ingreso real.
         * @param {string} rol Nombre del rol
         * @returns {Promise<{token: string, id: number, email: string}>} Token, id y correo
         */
        async crearUsuario(rol) {
            contador += 1;
            const email = `${prefijo}.${sufijo}.${contador}@pruebas.local`;
            const hash = await bcrypt.hash(claveTemporal, 4);
            const [r] = await db.execute(
                `INSERT INTO usuarios (nombres, apellidos, email, password_hash, telefono, id_rol)
                 SELECT 'Prueba', 'Temporal', ?, ?, '3001234567', id_rol FROM roles WHERE nombre_rol = ?`,
                [email, hash, rol]
            );
            const sesion = await this.llamar('POST', '/auth/login', { email, password: claveTemporal });
            return { token: sesion.datos.token, id: r.insertId, email };
        }
    };
}
