import { Store } from './store.js';
import { consultarPerfil } from './api.js';
import { renderApp } from './render.js';

// Manejadores por tema
import { showGlobalToast } from './manejadores/comunes.js';
import {
    irAPantalla, ejecutarAccionDeBoton, irAlAccesoDelPersonal, verCategoria, buscarEnElMenu, abrirBusqueda
} from './manejadores/navegacion.js';
import {
    abrirOpcionesDeProducto, agregarProducto, devolverDelCarrito, elegirOpcion, cambiarAnadido, alternarTamanos,
    reiniciarCantidad, cambiarCantidad, confirmarAlCarrito
} from './manejadores/carrito.js';
import { hacerPedido, elegirEntrega, guardarDireccion, enviarPedidoDelCarrito } from './manejadores/pedidos.js';
import {
    unirseConCodigo, olvidarMesa, procesarCodigoMesa, vigilarMesa, iniciarEscaner, cerrarModal
} from './manejadores/mesas.js';
import { cambiarModoDeCuenta, enviarCuentaDeCliente } from './manejadores/cuenta.js';
import {
    atenderMesa, avanzarPedido, elegirPedidoDeCocina, elegirPestanaDeVentas, ingresarPersonal
} from './manejadores/personal.js';
import {
    cargarMenu, ajustarExistencias, cambiarEstadoDeProducto, guardarProducto, reintentarInventario, editarProducto,
    eliminarDesdeBoton, actualizarVistaDeImagen
} from './manejadores/productos.js';
import {
    alternarModoEliminar, alternarFiltroDeReportes, elegirFiltroDeReportes, consultarRango
} from './manejadores/inventarioReportes.js';

// Gestión global de eventos
let eventsInitialized = false;

// Selector y acción de cada clic. Se revisan en este orden y gana el primero que coincida con el elemento
// o con alguno de sus padres, por eso el orden importa: varios selectores pueden coincidir.
const ACCIONES_DE_CLIC = [
    // Navegación
    ['[data-nav]', irAPantalla],
    ['[data-action]', ejecutarAccionDeBoton],
    ['#btn-go-admin', irAlAccesoDelPersonal],
    ['[data-select-profile]', boton => Store.setScreen(boton.getAttribute('data-select-profile'))],
    ['[data-admin-dest]', boton => Store.setScreen(boton.getAttribute('data-admin-dest'))],
    ['[data-select-category]', verCategoria],
    ['#btn-abrir-busqueda', abrirBusqueda],
    // Menú y carrito
    ['[data-add-product-id]', agregarProducto],
    ['.product-card', tarjeta => abrirOpcionesDeProducto(tarjeta.getAttribute('data-product-id'))],
    ['[data-cart-remove]', devolverDelCarrito],
    ['[data-cart-qty-inc]', boton => Store.updateCartQty(boton.getAttribute('data-cart-qty-inc'), 1)],
    ['[data-cart-qty-dec]', boton => Store.updateCartQty(boton.getAttribute('data-cart-qty-dec'), -1)],
    ['#btn-hacer-pedido', hacerPedido],
    // Mesa y cuenta del cliente
    ['#btn-abrir-escaner, [data-abrir-escaner]', () => iniciarEscaner()],
    ['[data-cerrar-escaner]', cerrarModal],
    ['#btn-unirse-mesa', unirseConCodigo],
    ['[data-olvidar-mesa]', olvidarMesa],
    ['[data-modo-cuenta]', cambiarModoDeCuenta],
    ['#btn-cuenta-cliente', enviarCuentaDeCliente],
    // Personal
    ['[data-mesa-accion]', atenderMesa],
    ['[data-pedido-accion]', avanzarPedido],
    ['[data-pedido-elegir]', elegirPedidoDeCocina],
    ['[data-ventas-pestana]', elegirPestanaDeVentas],
    ['#btn-admin-auth-submit', ingresarPersonal],
    // Inventario
    ['#btn-inventory-toggle-delete', alternarModoEliminar],
    ['#btn-inventory-retry', reintentarInventario],
    ['#btn-inventory-new-product', () => Store.abrirFormularioProducto()],
    ['[data-edit-product-id]', editarProducto],
    [
        '[data-toggle-product-id]',
        boton => cambiarEstadoDeProducto(boton.dataset.toggleProductId, boton.dataset.activar === 'true')
    ],
    ['[data-delete-product-id]', eliminarDesdeBoton],
    ['[data-set-option]', elegirOpcion],
    ['[data-stock-delta]', boton => ajustarExistencias(boton.dataset.stockId, Number(boton.dataset.stockDelta))],
    // Reportes y roles
    ['#btn-toggle-reports-dropdown', alternarFiltroDeReportes],
    ['[data-select-report-filter]', elegirFiltroDeReportes],
    ['#btn-consultar-reporte', consultarRango],
    ['[data-toast]', boton => showGlobalToast(boton.getAttribute('data-toast'))],
    // Ventanas modales: cerrar, opciones del producto, domicilio y envío
    ['[data-modal-close]', cerrarModal],
    ['[data-addon-delta]', cambiarAnadido],
    ['#btn-toggle-tamano', alternarTamanos],
    ['[data-modal-qty-return]', reiniciarCantidad],
    ['[data-modal-qty-delta]', cambiarCantidad],
    ['#btn-modal-confirm-add', confirmarAlCarrito],
    ['#btn-delivery-yes', () => elegirEntrega(true)],
    ['#btn-delivery-no', () => elegirEntrega(false)],
    ['#btn-submit-delivery-address', guardarDireccion],
    ['#btn-enviar-pedido', enviarPedidoDelCarrito]
];

/**
 * Ejecuta la primera acción cuyo selector coincide con el elemento del clic.
 * @param {Event} e Evento de clic
 */
function manejarClic(e) {
    for (const [selector, accion] of ACCIONES_DE_CLIC) {
        const elemento = e.target.closest(selector);
        if (elemento) {
            accion(elemento, e);
            return;
        }
    }
}

// Entrada de texto, formularios y teclado

/**
 * Guarda lo que se escribe: búsqueda, nota para cocina y nombre en la factura.
 * @param {Event} e Evento de entrada
 */
function manejarEntrada(e) {
    if (e.target.id === 'input-busqueda') {
        buscarEnElMenu(e.target.value);
    } else if (e.target.id === 'modal-kitchen-note' && Store.productModal) {
        Store.productModal.note = e.target.value;
    } else if (e.target.id === 'input-customer-name') {
        Store.customerName = e.target.value;
    }
}

/**
 * Formulario de producto: se envía al servidor, que valida otra vez.
 * @param {Event} e Evento de envío
 */
function enviarFormulario(e) {
    if (e.target.id === 'form-producto') {
        e.preventDefault();
        guardarProducto(e.target);
    }
}

/**
 * Indica si el campo es el correo o la contraseña del ingreso del personal.
 * @param {Element} campo Elemento que recibe la escritura
 * @returns {boolean} true si pertenece al ingreso del personal
 */
function esCampoDeIngreso(campo) {
    return campo.id === 'admin-auth-password' || campo.id === 'admin-auth-email';
}

// Botón que se pulsa al dar Enter según dónde esté el cursor
const BOTONES_DE_ENTER = [
    [esCampoDeIngreso, 'btn-admin-auth-submit'],
    [campo => campo.id === 'input-delivery-address', 'btn-submit-delivery-address'],
    [campo => campo.closest('#form-cuenta-cliente'), 'btn-cuenta-cliente'],
    [campo => campo.id === 'input-codigo-mesa', 'btn-unirse-mesa']
];

/**
 * Envía con la tecla Enter los campos de ingreso, dirección, cuenta y código de mesa.
 * @param {Element} campo Elemento con el cursor
 */
function enviarConEnter(campo) {
    for (const [aplica, idBoton] of BOTONES_DE_ENTER) {
        if (aplica(campo)) document.getElementById(idBoton)?.click();
    }
}

/**
 * Accesos directos de teclado: Escape cierra el modal y Enter envía.
 * @param {KeyboardEvent} e Evento de teclado
 */
function manejarTecla(e) {
    if (e.key === 'Escape' && Store.activeModal) cerrarModal();
    if (e.key === 'Enter') enviarConEnter(e.target);
}

/**
 * Limpia el mensaje de error del ingreso al volver a escribir.
 * @param {Event} e Evento de entrada
 */
function ocultarErrorDeIngreso(e) {
    if (!esCampoDeIngreso(e.target)) return;
    const errorMsg = document.getElementById('admin-auth-error');
    if (errorMsg) errorMsg.classList.add('hidden');
}

/** Conecta una sola vez los eventos de la aplicación. */
function setupEvents() {
    if (eventsInitialized) return;
    const app = document.getElementById('app');
    if (!app) return;
    eventsInitialized = true;

    app.addEventListener('input', manejarEntrada);
    app.addEventListener('change', actualizarVistaDeImagen);
    app.addEventListener('submit', enviarFormulario);
    app.addEventListener('click', manejarClic);
    document.addEventListener('keydown', manejarTecla);
    app.addEventListener('input', ocultarErrorDeIngreso);
}

// Inicialización y suscripción del store
Store.subscribe(() => {
    renderApp();
});

function initApp() {
    Store.cargarSesion();
    Store.cargarMesa();
    renderApp();
    setupEvents();
    cargarMenu();

    // La sesión guardada se confirma con el servidor; si el token no sirve, se cierra
    if (Store.sesion) {
        consultarPerfil().catch(error => {
            if (error.estado === 401) {
                Store.cerrarSesion();
                Store.setScreen('home');
            }
        });
    }

    // Si la mesa guardada sigue en curso, se vuelve a vigilar
    if (Store.mesa && Store.mesa.token) vigilarMesa();

    // QR escaneado con la cámara del celular: la página abre con ?mesa=código
    const codigoQr = new URLSearchParams(window.location.search).get('mesa');
    if (codigoQr) {
        window.history.replaceState(null, '', window.location.pathname);
        procesarCodigoMesa(codigoQr);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
