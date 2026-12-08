// Comunicación con la API REST del servidor de Node. Todas las rutas van bajo /api/v1.
const BASE = '/api/v1';

/**
 * Hace una petición a la API y devuelve el JSON de la respuesta.
 * @param {string} ruta Ruta después de /api/v1, por ejemplo '/productos'
 * @param {{metodo?: string, cuerpo?: object, token?: string}} opciones Método, datos y token de la sesión
 * @returns {Promise<object>} Los datos que respondió el servidor
 * @throws {Error} Con el mensaje del servidor y, si los hay, los errores por campo en error.errores
 */
export async function llamarApi(ruta, { metodo = 'GET', cuerpo, token } = {}) {
    const encabezados = { 'Content-Type': 'application/json' };
    if (token) encabezados.Authorization = `Bearer ${token}`;

    let respuesta;
    try {
        respuesta = await fetch(`${BASE}${ruta}`, {
            method: metodo,
            headers: encabezados,
            body: cuerpo ? JSON.stringify(cuerpo) : undefined
        });
    } catch {
        throw new Error('No hay conexión con el servidor. Revisa que esté encendido.');
    }

    const datos = await respuesta.json().catch(() => ({}));
    if (!respuesta.ok) {
        const error = new Error(datos.mensaje || 'No se pudo completar la acción');
        error.estado = respuesta.status;
        error.errores = datos.errores || {};
        throw error;
    }
    return datos;
}

// Funciones con nombre para cada ruta que usa el front-end
export const api = {
    listarProductos: () => llamarApi('/productos'),
    listarCategorias: () => llamarApi('/productos/categorias'),
    ingresar: (email, password) => llamarApi('/auth/login', { metodo: 'POST', cuerpo: { email, password } }),
    registrarCliente: datos => llamarApi('/auth/registro', { metodo: 'POST', cuerpo: datos }),
    enviarPedido: (pedido, token) => llamarApi('/pedidos', { metodo: 'POST', cuerpo: pedido, token }),
    listarInventario: token => llamarApi('/productos/gestion', { token }),
    listarImagenes: token => llamarApi('/productos/imagenes', { token }),
    crearProducto: (producto, token) => llamarApi('/productos', { metodo: 'POST', cuerpo: producto, token }),
    actualizarProducto: (id, producto, token) =>
        llamarApi(`/productos/${id}`, { metodo: 'PUT', cuerpo: producto, token }),
    cambiarStock: (id, delta, token) =>
        llamarApi(`/productos/${id}/stock`, { metodo: 'PATCH', cuerpo: { delta }, token }),
    eliminarProducto: (id, token) => llamarApi(`/productos/${id}`, { metodo: 'DELETE', token }),
    cambiarEstado: (id, activo, token) =>
        llamarApi(`/productos/${id}/estado`, { metodo: 'PATCH', cuerpo: { activo }, token })
};
