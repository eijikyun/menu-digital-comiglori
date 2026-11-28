import { API_URL, Store } from './store.js';

/**
 * Hace una petición a la API y devuelve el JSON, o lanza un error con el mensaje del servidor.
 * Agrega el token de la sesión si existe.
 * @param {string} ruta Ruta después de /api/v1, por ejemplo '/pedidos'
 * @param {object} [opciones] Método y cuerpo de la petición
 * @returns {Promise<object>} Respuesta del servidor
 */
async function llamarApi(ruta, { metodo = 'GET', cuerpo } = {}) {
    const encabezados = { 'Content-Type': 'application/json' };
    const token = Store.tokenSesion();
    if (token) encabezados.Authorization = `Bearer ${token}`;

    let respuesta;
    try {
        respuesta = await fetch(`${API_URL}${ruta}`, {
            method: metodo,
            headers: encabezados,
            body: cuerpo ? JSON.stringify(cuerpo) : undefined
        });
    } catch {
        throw new Error('No se pudo conectar con el servidor. Revisa que esté encendido.');
    }
    let datos = {};
    try {
        datos = await respuesta.json();
    } catch {
        // Respuesta sin cuerpo JSON
    }
    if (!respuesta.ok) {
        const error = new Error(datos.mensaje || 'Ocurrió un error, intenta de nuevo');
        error.estado = respuesta.status;
        throw error;
    }
    return datos;
}

/**
 * Inicia sesión con correo y contraseña.
 * @param {string} email Correo del usuario
 * @param {string} password Contraseña escrita por el usuario
 * @returns {Promise<{token: string, usuario: object}>} Sesión del usuario
 */
export function iniciarSesion(email, password) {
    return llamarApi('/auth/login', { metodo: 'POST', cuerpo: { email, password } });
}

/**
 * Crea una cuenta de cliente y devuelve la sesión ya iniciada.
 * @param {object} datos Nombres, apellidos, email, telefono y password
 * @returns {Promise<{token: string, usuario: object}>} Sesión del cliente
 */
export function registrarCliente(datos) {
    return llamarApi('/auth/registro', { metodo: 'POST', cuerpo: datos });
}

/**
 * Confirma con el servidor que el token guardado sigue siendo válido.
 * @returns {Promise<object>} Datos del usuario
 */
export function consultarPerfil() {
    return llamarApi('/auth/perfil');
}

/**
 * Pide la apertura de la mesa del QR escaneado.
 * @param {string} codigo Código de 12 caracteres del QR
 * @returns {Promise<object>} Número de mesa, estado y token si se creó la solicitud
 */
export function solicitarMesa(codigo) {
    return llamarApi(`/mesas/${codigo}/solicitud`, { metodo: 'POST' });
}

/**
 * Consulta el estado de la solicitud o de la mesa abierta.
 * @param {string} token Token temporal de la mesa
 * @returns {Promise<object>} Número, estado y código de acceso si está aprobada
 */
export function consultarAtencion(token) {
    return llamarApi(`/mesas/atencion/${token}`);
}

/**
 * Se une a una mesa ocupada con el código de 4 dígitos.
 * @param {string} codigo Código del QR
 * @param {string} codigoAcceso Los 4 dígitos que tiene el acompañante
 * @returns {Promise<object>} Token de la mesa
 */
export function unirseAMesa(codigo, codigoAcceso) {
    return llamarApi(`/mesas/${codigo}/unirse`, { metodo: 'POST', cuerpo: { codigoAcceso } });
}

/**
 * Envía el pedido del carrito.
 * @param {object} pedido Líneas, tipo, dirección, nombre y token de mesa si aplica
 * @returns {Promise<object>} Número y total del pedido
 */
export function enviarPedido(pedido) {
    return llamarApi('/pedidos', { metodo: 'POST', cuerpo: pedido });
}

/**
 * Lista las mesas con su estado, para Ventas.
 * @returns {Promise<{mesas: object[]}>} Mesas del restaurante
 */
export function listarMesas() {
    return llamarApi('/mesas');
}

/**
 * Ejecuta una acción de Ventas sobre una mesa.
 * @param {number} numero Número de la mesa
 * @param {'aprobar'|'rechazar'|'liberar'|'bloquear'} accion Acción a realizar
 * @param {object} [cuerpo] Datos extra, por ejemplo { bloquear: false }
 * @returns {Promise<object>} Mensaje del servidor
 */
export function accionMesa(numero, accion, cuerpo) {
    return llamarApi(`/mesas/${numero}/${accion}`, { metodo: 'POST', cuerpo });
}

/**
 * Lista los pedidos de uno o varios estados.
 * @param {string[]} estados Estados a consultar
 * @returns {Promise<{pedidos: object[]}>} Pedidos con sus líneas
 */
export function listarPedidos(estados) {
    return llamarApi(`/pedidos?estado=${encodeURIComponent(estados.join(','))}`);
}

/**
 * Cambia el estado de un pedido.
 * @param {number} id Número del pedido
 * @param {'aceptar'|'rechazar'|'listo'|'entregar'} accion Acción a realizar
 * @returns {Promise<object>} Mensaje del servidor
 */
export function cambiarEstadoPedido(id, accion) {
    return llamarApi(`/pedidos/${id}/estado`, { metodo: 'PATCH', cuerpo: { accion } });
}
