import { Store } from '../store.js';
import { setInventoryDeleteMode, getInventoryDeleteMode } from '../screens/adminInventory.js';
import { toggleReportsDropdown, setReportsDropdownOpen } from '../screens/adminReports.js';
import { renderApp } from '../render.js';

// Inventario y reportes del Administrador

/** Enciende o apaga el modo eliminar del inventario. */
export function alternarModoEliminar() {
    setInventoryDeleteMode(!getInventoryDeleteMode());
    renderApp();
}

/** Abre o cierra el filtro desplegable de reportes. */
export function alternarFiltroDeReportes() {
    toggleReportsDropdown();
    renderApp();
}

/**
 * Aplica el filtro elegido en reportes.
 * @param {Element} boton Opción del desplegable
 */
export function elegirFiltroDeReportes(boton) {
    Store.reportsFilter = boton.getAttribute('data-select-report-filter');
    setReportsDropdownOpen(false);
    renderApp();
}
