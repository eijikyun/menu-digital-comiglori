import crypto from 'node:crypto';
import { ConexionBD } from '../config/ConexionBD.js';

// Minutos que espera una solicitud antes de vencer y minutos de espera después de un rechazo
const MINUTOS_SOLICITUD = 10;
const MINUTOS_ESPERA_RECHAZO = 2;
// Horas que dura una atención aprobada si Ventas no libera la mesa
const HORAS_ATENCION = 4;
// Intentos fallidos del código de 4 dígitos y minutos de bloqueo al llegar al límite
const MAX_INTENTOS_CODIGO = 5;
const MINUTOS_BLOQUEO_CODIGO = 5;
// Rechazos seguidos que bloquean la mesa y ventana en minutos para contarlos
const MAX_RECHAZOS = 3;
const MINUTOS_RECHAZOS = 30;

/** Consultas de las tablas mesas y atenciones_mesa. */
export class MesaRepository {
    db = ConexionBD.obtenerPool();

    /**
     * Marca como vencidas las solicitudes que nadie respondió y cierra las atenciones
     * aprobadas hace más de 4 horas; en ambos casos libera la mesa.
     * Se llama antes de cada consulta para no depender de una tarea programada.
     */
    async vencerSolicitudes() {
        await this.db.execute(
            `UPDATE atenciones_mesa a
             JOIN mesas m ON m.id_mesa = a.id_mesa
             SET a.estado = 'Vencida', m.estado = 'Libre'
             WHERE a.estado = 'Pendiente'
               AND a.solicitada_en < NOW() - INTERVAL ${MINUTOS_SOLICITUD} MINUTE`
        );
        await this.db.execute(
            `UPDATE atenciones_mesa a
             JOIN mesas m ON m.id_mesa = a.id_mesa
             SET a.estado = 'Cerrada', a.cerrada_en = NOW(),
                 m.estado = 'Libre', m.codigo_acceso = NULL,
                 m.intentos_fallidos = 0, m.bloqueo_codigo_hasta = NULL
             WHERE a.estado = 'Aprobada'
               AND a.respondida_en < NOW() - INTERVAL ${HORAS_ATENCION} HOUR`
        );
    }

    /**
     * Busca una mesa por el código de su QR.
     * @param {string} codigo Código de 12 caracteres impreso en el QR
     * @returns {Promise<object|null>} La mesa o null si no existe
     */
    async buscarPorCodigo(codigo) {
        const [filas] = await this.db.execute(
            `SELECT id_mesa, numero, estado, codigo_acceso,
                    bloqueada_hasta > NOW() AS en_espera,
                    bloqueo_codigo_hasta > NOW() AS codigo_bloqueado
             FROM mesas WHERE codigo = ?`,
            [codigo]
        );
        return filas[0] ?? null;
    }

    /**
     * Crea la solicitud de una mesa libre y la deja en estado Solicitada.
     * @param {number} idMesa Identificador de la mesa
     * @returns {Promise<string>} Token temporal del celular que solicitó
     */
    async crearSolicitud(idMesa) {
        const token = crypto.randomBytes(16).toString('hex');
        const conexion = await this.db.getConnection();
        try {
            await conexion.beginTransaction();
            const [resultado] = await conexion.execute(
                `UPDATE mesas SET estado = 'Solicitada'
                 WHERE id_mesa = ? AND estado = 'Libre'`,
                [idMesa]
            );
            // Si otro celular ganó la solicitud al mismo tiempo, no se crea una segunda
            if (resultado.affectedRows === 0) {
                await conexion.rollback();
                return null;
            }
            await conexion.execute(
                'INSERT INTO atenciones_mesa (id_mesa, token) VALUES (?, ?)',
                [idMesa, token]
            );
            await conexion.commit();
            return token;
        } catch (error) {
            await conexion.rollback();
            throw error;
        } finally {
            conexion.release();
        }
    }

    /**
     * Busca la atención de un token con el estado de su mesa.
     * @param {string} token Token temporal del celular
     * @returns {Promise<object|null>} La atención o null si no existe
     */
    async buscarAtencion(token) {
        const [filas] = await this.db.execute(
            `SELECT a.id_atencion, a.estado, m.numero, m.codigo_acceso
             FROM atenciones_mesa a
             JOIN mesas m ON m.id_mesa = a.id_mesa
             WHERE a.token = ?`,
            [token]
        );
        return filas[0] ?? null;
    }

    /**
     * Devuelve el token de la atención aprobada de una mesa ocupada.
     * @param {number} idMesa Identificador de la mesa
     * @returns {Promise<string|null>} Token de la atención abierta
     */
    async tokenDeAtencionAbierta(idMesa) {
        const [filas] = await this.db.execute(
            `SELECT token FROM atenciones_mesa
             WHERE id_mesa = ? AND estado = 'Aprobada'
             ORDER BY id_atencion DESC LIMIT 1`,
            [idMesa]
        );
        return filas[0]?.token ?? null;
    }

    /**
     * Lista todas las mesas con su estado y la solicitud pendiente si tienen una.
     * @returns {Promise<object[]>} Mesas ordenadas por número
     */
    async listar() {
        const [filas] = await this.db.execute(
            `SELECT m.numero, m.estado, m.codigo_acceso,
                    a.solicitada_en, m.bloqueada_hasta > NOW() AS en_espera
             FROM mesas m
             LEFT JOIN atenciones_mesa a
               ON a.id_mesa = m.id_mesa AND a.estado IN ('Pendiente', 'Aprobada')
             ORDER BY m.numero`
        );
        return filas;
    }

    /**
     * Aprueba la solicitud pendiente de una mesa y le asigna un código de acceso.
     * @param {number} numero Número de la mesa
     * @param {number} idUsuario Empleado de ventas que aprueba
     * @returns {Promise<string|null>} El código de 4 dígitos o null si no había solicitud
     */
    async aprobar(numero, idUsuario) {
        const codigo = String(crypto.randomInt(0, 10000)).padStart(4, '0');
        const [resultado] = await this.db.execute(
            `UPDATE atenciones_mesa a
             JOIN mesas m ON m.id_mesa = a.id_mesa
             SET a.estado = 'Aprobada', a.respondida_en = NOW(), a.id_usuario = ?,
                 m.estado = 'Ocupada', m.codigo_acceso = ?,
                 m.intentos_fallidos = 0, m.bloqueo_codigo_hasta = NULL
             WHERE m.numero = ? AND a.estado = 'Pendiente'`,
            [idUsuario, codigo, numero]
        );
        return resultado.affectedRows > 0 ? codigo : null;
    }

    /**
     * Rechaza la solicitud pendiente de una mesa y la deja en espera unos minutos.
     * @param {number} numero Número de la mesa
     * @param {number} idUsuario Empleado de ventas que rechaza
     * Si la mesa acumula 3 rechazos en 30 minutos, queda bloqueada.
     * @returns {Promise<{bloqueada: boolean}|null>} null si no había solicitud pendiente
     */
    async rechazar(numero, idUsuario) {
        const [resultado] = await this.db.execute(
            `UPDATE atenciones_mesa a
             JOIN mesas m ON m.id_mesa = a.id_mesa
             SET a.estado = 'Rechazada', a.respondida_en = NOW(), a.id_usuario = ?,
                 m.estado = 'Libre',
                 m.bloqueada_hasta = NOW() + INTERVAL ${MINUTOS_ESPERA_RECHAZO} MINUTE
             WHERE m.numero = ? AND a.estado = 'Pendiente'`,
            [idUsuario, numero]
        );
        if (resultado.affectedRows === 0) return null;

        const [filas] = await this.db.execute(
            `SELECT COUNT(*) AS total
             FROM atenciones_mesa a
             JOIN mesas m ON m.id_mesa = a.id_mesa
             WHERE m.numero = ? AND a.estado = 'Rechazada'
               AND a.respondida_en > NOW() - INTERVAL ${MINUTOS_RECHAZOS} MINUTE`,
            [numero]
        );
        const bloqueada = filas[0].total >= MAX_RECHAZOS;
        if (bloqueada) {
            await this.db.execute(
                `UPDATE mesas SET estado = 'Bloqueada' WHERE numero = ?`,
                [numero]
            );
        }
        return { bloqueada };
    }

    /**
     * Libera una mesa ocupada: cierra su atención y borra el código de acceso.
     * @param {number} numero Número de la mesa
     * @returns {Promise<boolean>} true si la mesa estaba ocupada
     */
    async liberar(numero) {
        const [resultado] = await this.db.execute(
            `UPDATE mesas m
             LEFT JOIN atenciones_mesa a ON a.id_mesa = m.id_mesa AND a.estado = 'Aprobada'
             SET a.estado = 'Cerrada', a.cerrada_en = NOW(),
                 m.estado = 'Libre', m.codigo_acceso = NULL,
                 m.intentos_fallidos = 0, m.bloqueo_codigo_hasta = NULL
             WHERE m.numero = ? AND m.estado = 'Ocupada'`,
            [numero]
        );
        return resultado.affectedRows > 0;
    }

    /**
     * Bloquea o desbloquea una mesa. Al bloquear se cierra cualquier atención abierta.
     * Desbloquear solo afecta a las mesas que estaban bloqueadas.
     * @param {number} numero Número de la mesa
     * @param {boolean} bloquear true para bloquear, false para dejarla libre
     * @returns {Promise<boolean>} true si la mesa existe (al bloquear) o estaba bloqueada (al desbloquear)
     */
    async cambiarBloqueo(numero, bloquear) {
        if (!bloquear) {
            const [liberada] = await this.db.execute(
                `UPDATE mesas SET estado = 'Libre' WHERE numero = ? AND estado = 'Bloqueada'`,
                [numero]
            );
            return liberada.affectedRows > 0;
        }
        await this.db.execute(
            `UPDATE atenciones_mesa a
             JOIN mesas m ON m.id_mesa = a.id_mesa
             SET a.estado = 'Cerrada', a.cerrada_en = NOW()
             WHERE m.numero = ? AND a.estado IN ('Pendiente', 'Aprobada')`,
            [numero]
        );
        const [resultado] = await this.db.execute(
            `UPDATE mesas SET estado = 'Bloqueada', codigo_acceso = NULL WHERE numero = ?`,
            [numero]
        );
        return resultado.affectedRows > 0;
    }

    /**
     * Suma un intento fallido del código de 4 dígitos. Al llegar al máximo,
     * bloquea el código por unos minutos y reinicia el contador.
     * @param {number} idMesa Identificador de la mesa
     */
    async registrarIntentoFallido(idMesa) {
        // MySQL evalúa las asignaciones de izquierda a derecha, por eso el orden importa
        await this.db.execute(
            `UPDATE mesas
             SET intentos_fallidos = intentos_fallidos + 1,
                 bloqueo_codigo_hasta = IF(intentos_fallidos >= ${MAX_INTENTOS_CODIGO},
                                           NOW() + INTERVAL ${MINUTOS_BLOQUEO_CODIGO} MINUTE,
                                           bloqueo_codigo_hasta),
                 intentos_fallidos = IF(intentos_fallidos >= ${MAX_INTENTOS_CODIGO}, 0, intentos_fallidos)
             WHERE id_mesa = ?`,
            [idMesa]
        );
    }

    /**
     * Reinicia el contador de intentos fallidos del código de una mesa.
     * @param {number} idMesa Identificador de la mesa
     */
    async reiniciarIntentos(idMesa) {
        await this.db.execute(
            'UPDATE mesas SET intentos_fallidos = 0 WHERE id_mesa = ?',
            [idMesa]
        );
    }

    /**
     * Lista todas las mesas con su código, para generar los QR.
     * @returns {Promise<object[]>} Las mesas ordenadas por número
     */
    async listarCodigos() {
        const [filas] = await this.db.execute('SELECT numero, codigo FROM mesas ORDER BY numero');
        return filas;
    }
}
