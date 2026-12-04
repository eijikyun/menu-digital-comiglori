import { Store, ROLES } from '../store.js';
import { renderApp } from '../render.js';

// Navegación

/**
 * Cambia de pantalla y cierra la ventana desde la que se pidió, para que no quede encima.
 * @param {Element} boton Elemento con data-nav
 */
export function irAPantalla(boton) {
    Store.activeModal = null;
    Store.setScreen(boton.getAttribute('data-nav'));
}

// Qué hace cada botón con data-action; un valor que no esté aquí no hace nada
const ACCIONES_DE_BOTON = {
    'back-to-home': () => Store.setScreen('home'),
    'back-to-cart': () => Store.setScreen('cart'),
    logout: () => {
        Store.cerrarSesion();
        Store.setScreen('home');
    },
    'back-to-profiles': () => Store.setScreen('admin_profiles'),
    'back-to-dashboard': () => Store.setScreen('admin_dashboard')
};

/**
 * Botones de retroceso y acciones generales.
 * @param {Element} boton Elemento con data-action
 */
export function ejecutarAccionDeBoton(boton) {
    const accion = boton.getAttribute('data-action');
    if (Object.hasOwn(ACCIONES_DE_BOTON, accion)) ACCIONES_DE_BOTON[accion]();
}

/** Botón de acceso del personal en el inicio: con sesión va a su pantalla y sin ella al ingreso. */
export function irAlAccesoDelPersonal() {
    const esPersonal = Store.sesion && Store.sesion.rol !== 'Cliente';
    Store.setScreen(esPersonal ? ROLES[Store.sesion.rol].inicio : 'admin_auth');
}

/**
 * Selección de categoría desde el carrusel superior.
 * @param {Element} boton Categoría elegida
 */
export function verCategoria(boton) {
    Store.selectedCategory = boton.getAttribute('data-select-category');
    Store.setScreen('category');
}

/** Abre la pantalla de búsqueda vacía y deja el cursor listo para escribir. */
export function abrirBusqueda() {
    Store.searchQuery = '';
    Store.setScreen('search');
    document.getElementById('input-busqueda')?.focus();
}

/**
 * Filtra los productos y devuelve el cursor al buscador, que se acaba de volver a pintar.
 * @param {string} texto Lo escrito en el buscador
 */
export function buscarEnElMenu(texto) {
    Store.searchQuery = texto;
    renderApp();
    const newInput = document.getElementById('input-busqueda');
    if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(texto.length, texto.length);
    }
}
