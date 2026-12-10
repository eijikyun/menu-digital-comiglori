import { Store, ROLES } from '../store.js';
import { iniciarSesion, registrarCliente } from '../api.js';
import { mostrarErrorEn, liberarBotonConError, leerCampo, showGlobalToast } from './comunes.js';
import { renderApp } from '../render.js';

// Cuenta del cliente

/**
 * Cambia entre ingresar y crear cuenta.
 * @param {Element} boton Pestaña elegida
 */
export function cambiarModoDeCuenta(boton) {
    Store.modoCuenta = boton.getAttribute('data-modo-cuenta');
    renderApp();
}

/**
 * Reúne lo escrito en el formulario de cuenta.
 * @param {boolean} registro true si se está creando la cuenta
 * @returns {object} Correo y contraseña, y los datos personales en el registro
 */
function leerDatosDeCuenta(registro) {
    const datos = {
        email: leerCampo('cliente-email'),
        password: document.getElementById('cliente-password').value
    };
    if (registro) {
        Object.assign(
            datos,
            {
                nombres: leerCampo('cliente-nombres'),
                apellidos: leerCampo('cliente-apellidos'),
                telefono: leerCampo('cliente-telefono')
            }
        );
    }
    return datos;
}

/**
 * Revisa los datos que solo pide el registro.
 * @param {object} datos Datos del formulario
 * @returns {string|null} Primer error, o null si están bien
 */
function errorDeRegistro(datos) {
    if (datos.nombres.length < 2 || datos.apellidos.length < 2) return 'Escribe tus nombres y apellidos';
    if (!/^3[0-9]{9}$/.test(datos.telefono)) return 'El celular debe tener 10 dígitos y empezar por 3';
    if (datos.password.length < 8) return 'La contraseña debe tener al menos 8 caracteres';
    return null;
}

/**
 * Revisa el formulario de cuenta antes de enviarlo.
 * @param {object} datos Datos del formulario
 * @param {boolean} registro true si se está creando la cuenta
 * @returns {string|null} Primer error, o null si se puede enviar
 */
function errorDeCuenta(datos, registro) {
    const error = registro ? errorDeRegistro(datos) : null;
    if (error) return error;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(datos.email)) return 'El correo no es válido';
    if (!datos.password) return 'Escribe tu contraseña';
    return null;
}

/**
 * Abre la sesión que devuelve el servidor desde el formulario de cuenta.
 * @param {{usuario: object, token: string}} sesion Respuesta del servidor
 */
function abrirSesionDeCuenta({ usuario, token }) {
    Store.iniciarSesion(usuario, token);
    if (usuario.rol === 'Cliente') {
        Store.setScreen('cart');
        showGlobalToast(`Hola, ${usuario.nombre}`);
    } else {
        Store.setScreen(ROLES[usuario.rol].inicio);
    }
}

/**
 * Ingresa o registra al cliente con lo escrito en el formulario.
 * @param {HTMLButtonElement} boton Botón de envío
 */
export function enviarCuentaDeCliente(boton) {
    const errorMsg = document.getElementById('cliente-error');
    const registro = Store.modoCuenta === 'registro';
    const datos = leerDatosDeCuenta(registro);
    const invalido = errorDeCuenta(datos, registro);
    if (invalido) {
        mostrarErrorEn(errorMsg, invalido);
        return;
    }
    boton.disabled = true;
    (registro ? registrarCliente(datos) : iniciarSesion(datos.email, datos.password))
        .then(abrirSesionDeCuenta)
        .catch(error => liberarBotonConError(boton, errorMsg, error.message));
}
