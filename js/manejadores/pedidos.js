import { Store } from '../store.js';
import { enviarPedido } from '../api.js';
import { mostrarErrorEn, leerCampo, showGlobalToast, mostrarAvisoGrande } from './comunes.js';

/**
 * Decide qué ventana se abre al pedir: hace falta una mesa abierta o una cuenta de cliente.
 * @returns {string} Nombre del modal
 */
function modalParaPedir() {
    if (Store.mesa && Store.mesa.estado === 'Aprobada') return 'order_invoice';
    if (Store.sesion && Store.sesion.rol === 'Cliente') return 'delivery_question';
    if (Store.mesa && Store.mesa.estado === 'Pendiente') return 'mesa_estado';
    return 'pedir_requisito';
}

/** Botón Hacer pedido del carrito. */
export function hacerPedido() {
    if (Store.cartItems.length === 0) {
        showGlobalToast('Tu carrito está vacío');
        return;
    }
    Store.setModal(modalParaPedir());
}

// Domicilio y envío del pedido

/**
 * Respuesta a "¿Será domicilio?".
 * @param {boolean} esDomicilio true si el pedido va a domicilio
 */
export function elegirEntrega(esDomicilio) {
    Store.isDelivery = esDomicilio;
    Store.setModal(esDomicilio ? 'delivery_address' : 'order_invoice');
}

/** Guarda la dirección del domicilio y pasa a la factura. */
export function guardarDireccion() {
    const direccion = leerCampo('input-delivery-address');
    if (direccion.length < 5) {
        showGlobalToast('Escribe la dirección completa: calle, número y barrio');
        return;
    }
    Store.deliveryAddress = direccion;
    Store.setModal('order_invoice');
}

// Arma el pedido del carrito con los datos que pide el servidor
function armarPedido() {
    const lineas = Store.cartItems.map(item => ({
        idProducto: Number(item.productoId),
        cantidad: item.qty,
        opciones: item.opciones || {},
        nota: item.details && item.details !== 'Sin detalles del usuario' ? item.details : null
    }));
    if (Store.mesa && Store.mesa.estado === 'Aprobada') {
        return { lineas, tokenMesa: Store.mesa.token, nombre: (Store.customerName || '').trim() };
    }
    return {
        lineas,
        tipo: Store.isDelivery ? 'Domicilio' : 'Recoger',
        direccion: Store.isDelivery ? Store.deliveryAddress : null
    };
}

/**
 * Vacía el carrito y avisa el número del pedido.
 * @param {{numero: number}} r Respuesta del servidor
 */
function terminarPedidoEnviado(r) {
    Store.cartItems = [];
    Store.setModal(null);
    Store.setScreen('home');
    mostrarAvisoGrande('ok', 'Pedido enviado', [`Pedido ${r.numero} enviado. Ventas lo revisará en un momento.`]);
}

/**
 * Explica por qué no se envió el pedido; si la mesa ya no está abierta la marca como cerrada.
 * @param {Error & {estado?: number}} error Error de la petición
 * @param {HTMLButtonElement} boton Botón Enviar pedido
 * @param {HTMLElement} errorMsg Párrafo del error
 */
function mostrarFalloDePedido(error, boton, errorMsg) {
    boton.disabled = false;
    if (error.estado === 403 && Store.mesa) {
        Store.guardarMesa({ ...Store.mesa, estado: 'Cerrada', token: null, mensaje: error.message });
        Store.setModal('mesa_estado');
        return;
    }
    mostrarErrorEn(errorMsg, error.message);
}

/**
 * Envía el pedido del carrito al servidor.
 * @param {HTMLButtonElement} boton Botón Enviar pedido
 */
export function enviarPedidoDelCarrito(boton) {
    const nombreInput = document.getElementById('input-customer-name');
    if (nombreInput) Store.customerName = nombreInput.value;
    const errorMsg = document.getElementById('pedido-error');
    const pedido = armarPedido();
    if (pedido.tokenMesa && pedido.nombre.length < 2) {
        mostrarErrorEn(errorMsg, 'Escribe tu nombre para entregarte el pedido');
        return;
    }
    boton.disabled = true;
    enviarPedido(pedido)
        .then(terminarPedidoEnviado)
        .catch(error => mostrarFalloDePedido(error, boton, errorMsg));
}
