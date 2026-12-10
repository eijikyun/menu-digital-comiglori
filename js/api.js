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
        // Un mensaje por campo cuando el servidor rechaza un formulario
        error.errores = datos.errores;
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
 * Consulta las ventas entre dos fechas. Solo para el Administrador.
 * @param {string} desde Primer día, AAAA-MM-DD
 * @param {string} hasta Último día, AAAA-MM-DD
 * @returns {Promise<{ingresos: number, pedidos: number, unidades: number, masVendidos: object[]}>} Reporte
 */
export function consultarVentas(desde, hasta) {
    return llamarApi(`/reportes/ventas?desde=${desde}&hasta=${hasta}`);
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
 * Cambia el estado de un pedido. Para enviarlo a cocina se usa confirmarPago.
 * @param {number} id Número del pedido
 * @param {'rechazar'|'listo'|'entregar'} accion Acción a realizar
 * @returns {Promise<object>} Mensaje del servidor
 */
export function cambiarEstadoPedido(id, accion) {
    return llamarApi(`/pedidos/${id}/estado`, { metodo: 'PATCH', cuerpo: { accion } });
}

/**
 * Ventas confirma el pago: nace el comprobante y el pedido pasa a cocina.
 * @param {number} id Número del pedido
 * @param {{metodoPago: string, valorRecibido?: string}} pago Método y, en efectivo, el valor recibido
 * @returns {Promise<{mensaje: string, comprobante: object}>} Mensaje y comprobante
 */
export function confirmarPago(id, pago) {
    return llamarApi(`/pedidos/${id}/pago`, { metodo: 'POST', cuerpo: pago });
}

/**
 * Consulta el menú público: solo los productos activos.
 * @returns {Promise<{productos: object[]}>} Productos con su categoría
 */
export function listarProductos() {
    return llamarApi('/productos');
}

/**
 * Consulta todos los productos, también los inhabilitados. Solo para el Administrador.
 * @returns {Promise<{productos: object[]}>} Productos con su estado
 */
export function listarProductosGestion() {
    return llamarApi('/productos/gestion');
}

/**
 * Lista las categorías del menú.
 * @returns {Promise<{categorias: {id: number, nombre: string}[]}>} Categorías activas
 */
export function listarCategorias() {
    return llamarApi('/productos/categorias');
}

/**
 * Lista las imágenes que se pueden asignar a un producto.
 * @returns {Promise<{imagenes: string[]}>} Rutas de las imágenes
 */
export function listarImagenesProducto() {
    return llamarApi('/productos/imagenes');
}

/**
 * Registra un producto nuevo.
 * @param {object} datos Nombre, descripción, subcategoría, tipo, precio, stock, imagen e idCategoria
 * @returns {Promise<{producto: object}>} El producto creado
 */
export function crearProducto(datos) {
    return llamarApi('/productos', { metodo: 'POST', cuerpo: datos });
}

/**
 * Reemplaza los datos de un producto.
 * @param {number} id Identificador del producto
 * @param {object} datos Los mismos campos que al crearlo
 * @returns {Promise<{producto: object}>} El producto actualizado
 */
export function actualizarProducto(id, datos) {
    return llamarApi(`/productos/${id}`, { metodo: 'PUT', cuerpo: datos });
}

/**
 * Suma o resta existencias de un producto.
 * @param {number} id Identificador del producto
 * @param {number} delta Unidades a sumar o, si es negativo, a restar
 * @returns {Promise<{producto: object}>} El producto con su stock nuevo
 */
export function cambiarStockProducto(id, delta) {
    return llamarApi(`/productos/${id}/stock`, { metodo: 'PATCH', cuerpo: { delta } });
}

/**
 * Habilita o inhabilita un producto del menú.
 * @param {number} id Identificador del producto
 * @param {boolean} activo true para mostrarlo en el menú
 * @returns {Promise<{producto: object}>} El producto con su estado nuevo
 */
export function cambiarEstadoProducto(id, activo) {
    return llamarApi(`/productos/${id}/estado`, { metodo: 'PATCH', cuerpo: { activo } });
}

/**
 * Borra un producto que nunca se vendió.
 * @param {number} id Identificador del producto
 * @returns {Promise<object>} Mensaje del servidor
 */
export function eliminarProducto(id) {
    return llamarApi(`/productos/${id}`, { metodo: 'DELETE' });
}
