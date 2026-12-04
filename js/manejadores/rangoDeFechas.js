// Fechas de cada filtro de reportes, con el calendario del equipo

// Filtro en el que la persona escribe las dos fechas
export const RANGO = 'Rango de fechas';

/**
 * Escribe una fecha local como AAAA-MM-DD.
 * @param {Date} fecha Fecha
 * @returns {string} Fecha escrita
 */
function escribirFecha(fecha) {
    const dos = n => String(n).padStart(2, '0');
    return `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}`;
}

/**
 * Rango que va desde el comienzo del día, la semana (lunes), el mes o el año hasta hoy.
 * @param {'Día'|'Semana'|'Mes'|'Año'} filtro Periodo elegido
 * @param {Date} [hoy] Día actual
 * @returns {{desde: string, hasta: string}} Primer y último día
 */
export function rangoDelFiltro(filtro, hoy = new Date()) {
    const desde = new Date(hoy);
    if (filtro === 'Semana') desde.setDate(hoy.getDate() - ((hoy.getDay() + 6) % 7));
    if (filtro === 'Mes') desde.setDate(1);
    if (filtro === 'Año') desde.setMonth(0, 1);
    return { desde: escribirFecha(desde), hasta: escribirFecha(hoy) };
}
