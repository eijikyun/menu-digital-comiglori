import { Store } from '../store.js';
import { setInventoryDeleteMode, getInventoryDeleteMode } from '../screens/adminInventory.js';
import { toggleReportsDropdown, setReportsDropdownOpen } from '../screens/adminReports.js';
import { renderApp } from '../render.js';
import { consultarVentas } from '../api.js';
import { rangoDelFiltro, RANGO } from './rangoDeFechas.js';
import { leerCampo } from './comunes.js';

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

// Número de la última consulta, para descartar las respuestas que llegan tarde
let consultaActual = 0;

/** Consulta las ventas de hoy y las del filtro elegido, y vuelve a pintar. */
export async function cargarReportes() {
    const reportes = Store.reportes;
    const consulta = ++consultaActual;
    reportes.intentado = true;
    reportes.periodo = null;
    reportes.error = null;
    const elegido = reportes.filtro === RANGO ? reportes : rangoDelFiltro(reportes.filtro);
    try {
        const [hoy, periodo] = await Promise.all(
            [rangoDelFiltro('Día'), elegido].map(({ desde, hasta }) => consultarVentas(desde, hasta))
        );
        if (consulta !== consultaActual) return;
        reportes.hoy = hoy;
        reportes.periodo = periodo;
    } catch (error) {
        if (consulta !== consultaActual) return;
        reportes.error = error.message;
    }
    if (Store.currentScreen === 'admin_reports') renderApp();
}

/**
 * Aplica el filtro elegido en reportes. El rango de fechas empieza con lo que va del mes.
 * @param {Element} boton Opción del desplegable
 */
export function elegirFiltroDeReportes(boton) {
    const reportes = Store.reportes;
    reportes.filtro = boton.getAttribute('data-select-report-filter');
    if (reportes.filtro === RANGO && !reportes.desde) Object.assign(reportes, rangoDelFiltro('Mes'));
    setReportsDropdownOpen(false);
    cargarReportes();
    renderApp();
}

/** Consulta las ventas entre las dos fechas escritas. */
export function consultarRango() {
    Store.reportes.desde = leerCampo('reporte-desde');
    Store.reportes.hasta = leerCampo('reporte-hasta');
    cargarReportes();
    renderApp();
}
