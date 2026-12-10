import { Store, ROLES } from '../store.js';
import { iniciarSesion, listarMesas, accionMesa, listarPedidos, cambiarEstadoPedido } from '../api.js';
import { liberarBotonConError, showGlobalToast, mostrarAvisoGrande } from './comunes.js';

// Personal: ingreso, Ventas y Cocina

/**
 * El formulario del personal no admite cuentas de cliente.
 * @param {HTMLButtonElement} boton Botón que se había deshabilitado
 * @param {HTMLElement} errorMsg Párrafo del error
 */
function rechazarCuentaDeCliente(boton, errorMsg) {
    liberarBotonConError(boton, errorMsg, 'Esta es una cuenta de cliente. Para pedir usa el carrito.');
}

/**
 * Muestra la respuesta de una acción de Ventas o Cocina y vuelve a pedir los datos.
 * @param {Promise<{mensaje: string}>} peticion Petición ya enviada
 */
function terminarAccionDelPersonal(peticion) {
    peticion
        .then(r => showGlobalToast(r.mensaje))
        .catch(error => showGlobalToast(error.message))
        .finally(cargarDatosPersonal);
}

/**
 * Ventas: aprueba, rechaza, libera, bloquea o desbloquea una mesa.
 * @param {HTMLButtonElement} boton Elemento con data-mesa-accion
 */
export function atenderMesa(boton) {
    const numero = Number(boton.getAttribute('data-mesa-numero'));
    const accion = boton.getAttribute('data-mesa-accion');
    const peticion = accion === 'desbloquear'
        ? accionMesa(numero, 'bloquear', { bloquear: false })
        : accionMesa(numero, accion);
    boton.disabled = true;
    terminarAccionDelPersonal(peticion);
}

/**
 * Cómo se nombra el destino de un pedido en un aviso.
 * @param {object} pedido Pedido
 * @returns {string} "Mesa 3", "domicilio" o "para recoger"
 */
function destinoDelPedido(pedido) {
    if (pedido.tipo_pedido === 'Mesa') return `Mesa ${pedido.mesa}`;
    return pedido.tipo_pedido === 'Domicilio' ? 'domicilio' : 'para recoger';
}

// Aviso grande de cada acción sobre un pedido: tipo, título y detalles
const AVISOS_DE_PEDIDO = {
    aceptar: p => [
        'cocina',
        'Producto agregado a la cola de cocina',
        [`Pedido ${p.id_pedido}, ${destinoDelPedido(p)}, ${p.nombre_cliente}`]
    ],
    rechazar: p => [
        'no',
        'Pedido rechazado',
        [`Pedido ${p.id_pedido}, ${destinoDelPedido(p)}, ${p.nombre_cliente}`]
    ],
    listo: p => [
        'ok',
        'Producto realizado',
        [
            `Pedido ${p.id_pedido}, ${destinoDelPedido(p)}, ${p.lineas[0].nombre_producto}`,
            'Continúe con el siguiente producto en la cola'
        ]
    ]
};

/**
 * Ventas y Cocina: avanza el estado de un pedido.
 * @param {HTMLButtonElement} boton Elemento con data-pedido-accion
 */
export function avanzarPedido(boton) {
    boton.disabled = true;
    const id = Number(boton.getAttribute('data-pedido-id'));
    const accion = boton.getAttribute('data-pedido-accion');
    // El pedido se busca antes de la petición, porque después ya salió de la lista
    const pedido = Store.personal.pedidos.find(p => p.id_pedido === id);
    const peticion = cambiarEstadoPedido(id, accion);
    if (!pedido || !Object.hasOwn(AVISOS_DE_PEDIDO, accion)) {
        terminarAccionDelPersonal(peticion);
        return;
    }
    peticion
        .then(() => mostrarAvisoGrande(...AVISOS_DE_PEDIDO[accion](pedido)))
        .catch(error => showGlobalToast(error.message))
        .finally(cargarDatosPersonal);
}

/**
 * Ventas: cambia entre pedidos por aceptar, mesas y listos.
 * @param {Element} boton Botón con data-ventas-pestana
 */
export function elegirPestanaDeVentas(boton) {
    Store.pestanaVentas = boton.getAttribute('data-ventas-pestana');
    Store.notify();
}

/**
 * Cocina: deja como actual el pedido que se tocó en la cola.
 * @param {Element} tarjeta Tarjeta con data-pedido-elegir
 */
export function elegirPedidoDeCocina(tarjeta) {
    Store.pedidoDeCocina = Number(tarjeta.getAttribute('data-pedido-elegir'));
    Store.notify();
}

/**
 * Inicio de sesión del personal contra el servidor.
 * @param {HTMLButtonElement} boton Botón Ingresar
 */
export function ingresarPersonal(boton) {
    const email = document.getElementById('admin-auth-email').value.trim();
    const password = document.getElementById('admin-auth-password').value;
    const errorMsg = document.getElementById('admin-auth-error');
    boton.disabled = true;
    iniciarSesion(email, password)
        .then(({ usuario, token }) => {
            if (usuario.rol === 'Cliente') {
                rechazarCuentaDeCliente(boton, errorMsg);
                return;
            }
            Store.iniciarSesion(usuario, token);
            Store.setScreen(ROLES[usuario.rol].inicio);
        })
        .catch(error => liberarBotonConError(boton, errorMsg, error.message));
}

// Datos del personal: Ventas ve mesas y pedidos, Cocina ve los pedidos en preparación
let actualizacionPersonal = null;

async function cargarDatosPersonal() {
    const pantalla = Store.currentScreen;
    if (!Store.sesion || !['sales', 'kitchen'].includes(pantalla)) {
        clearInterval(actualizacionPersonal);
        actualizacionPersonal = null;
        return;
    }
    try {
        let nuevos;
        if (pantalla === 'sales') {
            const [m, p] = await Promise.all([listarMesas(), listarPedidos(['Pendiente', 'Listo'])]);
            nuevos = { mesas: m.mesas, pedidos: p.pedidos, cargado: true };
        } else {
            const p = await listarPedidos(['En preparacion']);
            nuevos = { mesas: [], pedidos: p.pedidos, cargado: true };
        }
        // Solo se repinta si los datos cambiaron
        if (JSON.stringify(nuevos) !== JSON.stringify(Store.personal)) {
            Store.personal = nuevos;
            Store.notify();
        }
    } catch (error) {
        if (error.estado === 401) {
            Store.cerrarSesion();
            Store.setScreen('admin_auth');
            showGlobalToast('La sesión venció, ingresa de nuevo');
        }
    }
}

// Mientras Ventas o Cocina estén abiertas, los datos se actualizan cada 5 segundos
export function vigilarPantallaPersonal() {
    const enPersonal = ['sales', 'kitchen'].includes(Store.currentScreen);
    if (enPersonal && !actualizacionPersonal) {
        Store.personal = { mesas: [], pedidos: [], cargado: false };
        cargarDatosPersonal();
        actualizacionPersonal = setInterval(cargarDatosPersonal, 5000);
    }
    if (!enPersonal && actualizacionPersonal) {
        clearInterval(actualizacionPersonal);
        actualizacionPersonal = null;
    }
}
