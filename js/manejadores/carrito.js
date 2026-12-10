import { Store } from '../store.js';
import { showGlobalToast } from './comunes.js';

// Menú y carrito

/**
 * Abre el modal de opciones del producto, si está en el catálogo.
 * @param {string} id Identificador del producto
 */
export function abrirOpcionesDeProducto(id) {
    const prod = Store.products.find(p => p.id === id);
    if (prod) Store.openProductModal(prod);
}

/**
 * Botón de agregar: abre las opciones sin que el clic llegue a nada más.
 * @param {Element} boton Elemento con data-add-product-id
 * @param {Event} e Evento de clic
 */
export function agregarProducto(boton, e) {
    e.stopPropagation();
    abrirOpcionesDeProducto(boton.getAttribute('data-add-product-id'));
}

/**
 * Quita un producto del carrito.
 * @param {Element} boton Elemento con data-cart-remove
 */
export function devolverDelCarrito(boton) {
    Store.removeCartItem(boton.getAttribute('data-cart-remove'));
    showGlobalToast('Producto devuelto del carrito');
}

/** Guarda la nota para cocina antes de que el modal de producto se vuelva a pintar. */
function conservarNotaDeCocina() {
    const noteInput = document.getElementById('modal-kitchen-note');
    if (noteInput && Store.productModal) Store.productModal.note = noteInput.value;
}

// Modal "¿Cómo lo quieres?"

/**
 * Elige el tipo de arepa o el tamaño de la bebida.
 * @param {Element} boton Elemento con data-set-option
 */
export function elegirOpcion(boton) {
    conservarNotaDeCocina();
    // Al elegir, el desplegable de tamaños se cierra
    Store.productModal.tamanoAbierto = false;
    Store.setModalOption(boton.getAttribute('data-set-option'), boton.getAttribute('data-value'));
}

/** Abre o cierra el desplegable de tamaños de la bebida. */
export function alternarTamanos() {
    conservarNotaDeCocina();
    Store.setModalOption('tamanoAbierto', !Store.productModal.tamanoAbierto);
}

/**
 * Suma o resta un añadido del producto.
 * @param {Element} boton Elemento con data-addon y data-addon-delta
 */
export function cambiarAnadido(boton) {
    conservarNotaDeCocina();
    Store.cambiarAnadido(boton.dataset.addon, Number(boton.dataset.addonDelta));
}

/** Devuelve la cantidad y los adicionales del modal a como estaban. */
export function reiniciarCantidad() {
    conservarNotaDeCocina();
    Store.resetProductModalQty();
}

/**
 * Suma o resta unidades en el modal de producto.
 * @param {Element} boton Elemento con data-modal-qty-delta
 */
export function cambiarCantidad(boton) {
    const delta = parseInt(boton.getAttribute('data-modal-qty-delta'), 10) || 0;
    conservarNotaDeCocina();
    Store.updateProductModalQty(delta);
}

/** Agrega al carrito el producto personalizado. */
export function confirmarAlCarrito() {
    conservarNotaDeCocina();
    const prodName = Store.selectedProduct
        ? (Store.selectedProduct.title || Store.selectedProduct.name)
        : 'Producto';
    Store.confirmAddProductModal();
    showGlobalToast(`¡${prodName} agregado al carrito!`);
}
