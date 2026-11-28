import { API_URL } from './store.js';

/**
 * Envía el correo y la contraseña al servidor para iniciar sesión.
 * @param {string} email Correo del usuario
 * @param {string} password Contraseña escrita por el usuario
 * @returns {Promise<{token: string, usuario: {id: number, nombre: string, rol: string}}>}
 */
export async function iniciarSesion(email, password) {
    let respuesta;
    try {
        respuesta = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
    } catch {
        throw new Error('No se pudo conectar con el servidor. Revisa que esté encendido.');
    }
    const datos = await respuesta.json();
    if (!respuesta.ok) {
        throw new Error(datos.mensaje || 'No se pudo iniciar sesión');
    }
    return datos;
}
