import { MesaRepository } from '../repositories/MesaRepository.js';

const mesas = new MesaRepository();

const CODIGO_QR = /^[a-f0-9]{12}$/;
const TOKEN = /^[a-f0-9]{32}$/;

/**
 * Valida el número de mesa que llega en la ruta.
 * @param {string} valor Texto de la ruta
 * @returns {number|null} El número o null si no es válido
 */
function numeroDeMesa(valor) {
    const numero = Number(valor);
    return Number.isInteger(numero) && numero > 0 ? numero : null;
}

/**
 * Responde según el estado de la mesa cuando no se puede crear una solicitud nueva.
 * @param {object} mesa Mesa encontrada por su código
 * @returns {{estado: number, cuerpo: object}|null} La respuesta con su código, o null si la mesa se puede solicitar
 */
function respuestaSiNoSePuedeSolicitar(mesa) {
    if (mesa.estado === 'Bloqueada') {
        return { estado: 423, cuerpo: { mensaje: 'Esta mesa no está disponible. Pide ayuda al personal.' } };
    }
    if (mesa.estado === 'Ocupada') {
        const mensaje = 'Esta mesa ya está abierta. Escribe el código que tiene tu acompañante.';
        return { estado: 200, cuerpo: { numero: mesa.numero, estado: 'Ocupada', mensaje } };
    }
    if (mesa.estado === 'Solicitada') {
        const mensaje = 'Esta mesa ya pidió apertura. Espera a que Ventas la abra y pide el código a tu acompañante.';
        return { estado: 200, cuerpo: { numero: mesa.numero, estado: 'Solicitada', mensaje } };
    }
    if (mesa.en_espera) {
        return { estado: 429, cuerpo: { mensaje: 'Espera unos minutos antes de volver a pedir la mesa.' } };
    }
    return null;
}

/**
 * El cliente escanea el QR: crea la solicitud de una mesa libre o informa su estado.
 * @param {import('express').Request} req Petición con el código del QR en la ruta
 * @param {import('express').Response} res Respuesta con el estado de la mesa
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function solicitarMesa(req, res, next) {
    const { codigo } = req.params;
    if (!CODIGO_QR.test(codigo)) {
        return res.status(400).json({ mensaje: 'Código de mesa no válido' });
    }
    try {
        await mesas.vencerSolicitudes();
        const mesa = await mesas.buscarPorCodigo(codigo);
        if (!mesa) {
            return res.status(404).json({ mensaje: 'No se reconoció la mesa' });
        }
        const respuesta = respuestaSiNoSePuedeSolicitar(mesa);
        if (respuesta) {
            return res.status(respuesta.estado).json(respuesta.cuerpo);
        }
        const token = await mesas.crearSolicitud(mesa.id_mesa);
        if (!token) {
            return res.json({ numero: mesa.numero, estado: 'Solicitada', mensaje: 'Esta mesa ya pidió apertura.' });
        }
        res.status(201).json({ numero: mesa.numero, estado: 'Pendiente', token });
    } catch (error) {
        next(error);
    }
}

/**
 * El celular consulta en qué va su solicitud o si su mesa sigue abierta.
 * @param {import('express').Request} req Petición con el token en la ruta
 * @param {import('express').Response} res Respuesta con el estado de la atención
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function consultarAtencion(req, res, next) {
    const { token } = req.params;
    if (!TOKEN.test(token)) {
        return res.status(400).json({ mensaje: 'Token no válido' });
    }
    try {
        await mesas.vencerSolicitudes();
        const atencion = await mesas.buscarAtencion(token);
        if (!atencion) {
            return res.status(404).json({ mensaje: 'No se encontró la solicitud' });
        }
        const datos = { numero: atencion.numero, estado: atencion.estado };
        if (atencion.estado === 'Aprobada') datos.codigoAcceso = atencion.codigo_acceso;
        res.json(datos);
    } catch (error) {
        next(error);
    }
}

/**
 * Comprueba el formato del código del QR y del código de acceso de 4 dígitos.
 * @param {string} codigo Código del QR que llega en la ruta
 * @param {string} codigoAcceso Código de 4 dígitos escrito por el acompañante
 * @returns {boolean} true si los dos tienen el formato correcto
 */
function tieneFormatoValido(codigo, codigoAcceso) {
    return CODIGO_QR.test(codigo) && /^[0-9]{4}$/.test(codigoAcceso);
}

/**
 * Comprueba que la mesa esté ocupada y que el código de acceso escrito sea el suyo.
 * @param {object|null} mesa Mesa encontrada por su código, o null si no existe
 * @param {string} codigoAcceso Código de 4 dígitos escrito por el acompañante
 * @returns {boolean} true si la mesa está ocupada y el código coincide
 */
function coincideElCodigoDeAcceso(mesa, codigoAcceso) {
    return Boolean(mesa) && mesa.estado === 'Ocupada' && mesa.codigo_acceso === codigoAcceso;
}

/**
 * Un acompañante se une a una mesa ocupada escribiendo el código de 4 dígitos.
 * @param {import('express').Request} req Petición con el código del QR y el código de acceso
 * @param {import('express').Response} res Respuesta con el token de la mesa
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function unirseAMesa(req, res, next) {
    const { codigo } = req.params;
    const codigoAcceso = String(req.body?.codigoAcceso ?? '');
    if (!tieneFormatoValido(codigo, codigoAcceso)) {
        return res.status(400).json({ mensaje: 'Escribe los 4 dígitos del código de la mesa' });
    }
    try {
        const mesa = await mesas.buscarPorCodigo(codigo);
        if (mesa?.codigo_bloqueado) {
            return res.status(429).json({ mensaje: 'Demasiados intentos. Pide ayuda al personal.' });
        }
        if (!coincideElCodigoDeAcceso(mesa, codigoAcceso)) {
            if (mesa?.estado === 'Ocupada') await mesas.registrarIntentoFallido(mesa.id_mesa);
            return res.status(401).json({ mensaje: 'El código no es correcto' });
        }
        await mesas.reiniciarIntentos(mesa.id_mesa);
        const token = await mesas.tokenDeAtencionAbierta(mesa.id_mesa);
        res.json({ numero: mesa.numero, estado: 'Aprobada', token, codigoAcceso });
    } catch (error) {
        next(error);
    }
}

/**
 * Lista las mesas con su estado para la pantalla de ventas.
 * @param {import('express').Request} req Petición de un usuario de ventas
 * @param {import('express').Response} res Respuesta con las mesas
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function listarMesas(req, res, next) {
    try {
        await mesas.vencerSolicitudes();
        res.json({ mesas: await mesas.listar() });
    } catch (error) {
        next(error);
    }
}

/**
 * Ventas aprueba la solicitud de una mesa.
 * @param {import('express').Request} req Petición con el número de mesa
 * @param {import('express').Response} res Respuesta con el código de acceso
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function aprobarMesa(req, res, next) {
    const numero = numeroDeMesa(req.params.numero);
    if (!numero) return res.status(400).json({ mensaje: 'Número de mesa no válido' });
    try {
        const codigo = await mesas.aprobar(numero, req.usuario.id);
        if (!codigo) return res.status(404).json({ mensaje: `La mesa ${numero} no tiene una solicitud pendiente` });
        res.json({ mensaje: `Mesa ${numero} abierta`, codigoAcceso: codigo });
    } catch (error) {
        next(error);
    }
}

/**
 * Ventas rechaza la solicitud de una mesa.
 * @param {import('express').Request} req Petición con el número de mesa
 * @param {import('express').Response} res Respuesta con el resultado
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function rechazarMesa(req, res, next) {
    const numero = numeroDeMesa(req.params.numero);
    if (!numero) return res.status(400).json({ mensaje: 'Número de mesa no válido' });
    try {
        const rechazo = await mesas.rechazar(numero, req.usuario.id);
        if (!rechazo) return res.status(404).json({ mensaje: `La mesa ${numero} no tiene una solicitud pendiente` });
        if (rechazo.bloqueada) {
            return res.json({ mensaje: `Mesa ${numero} bloqueada por solicitudes repetidas` });
        }
        res.json({ mensaje: `Solicitud de la mesa ${numero} rechazada` });
    } catch (error) {
        next(error);
    }
}

/**
 * Ventas libera una mesa cuando el cliente se va.
 * @param {import('express').Request} req Petición con el número de mesa
 * @param {import('express').Response} res Respuesta con el resultado
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function liberarMesa(req, res, next) {
    const numero = numeroDeMesa(req.params.numero);
    if (!numero) return res.status(400).json({ mensaje: 'Número de mesa no válido' });
    try {
        const liberada = await mesas.liberar(numero);
        if (!liberada) return res.status(404).json({ mensaje: `La mesa ${numero} no estaba ocupada` });
        res.json({ mensaje: `Mesa ${numero} liberada` });
    } catch (error) {
        next(error);
    }
}

/**
 * Ventas bloquea o desbloquea una mesa, por ejemplo si recibe peticiones falsas.
 * @param {import('express').Request} req Petición con el número de mesa y bloquear en el cuerpo
 * @param {import('express').Response} res Respuesta con el resultado
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function bloquearMesa(req, res, next) {
    const numero = numeroDeMesa(req.params.numero);
    if (!numero) return res.status(400).json({ mensaje: 'Número de mesa no válido' });
    const bloquear = req.body?.bloquear !== false;
    try {
        const cambiada = await mesas.cambiarBloqueo(numero, bloquear);
        if (!cambiada && !bloquear) return res.status(409).json({ mensaje: 'La mesa no estaba bloqueada' });
        if (!cambiada) return res.status(404).json({ mensaje: `No existe la mesa ${numero}` });
        res.json({ mensaje: bloquear ? `Mesa ${numero} bloqueada` : `Mesa ${numero} disponible` });
    } catch (error) {
        next(error);
    }
}
