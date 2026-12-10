import { Store, esc, precioCOP } from '../store.js';
import { UI } from '../components/uiComponents.js';
import { RANGO } from '../manejadores/rangoDeFechas.js';

// Pantalla de reportes y estadísticas

// Estado del menú desplegable de filtros
let isReportsDropdownOpen = false;

export function toggleReportsDropdown() {
    isReportsDropdownOpen = !isReportsDropdownOpen;
}

export function setReportsDropdownOpen(val) {
    isReportsDropdownOpen = val;
}

// Dibujos de las tres tarjetas, con su color
const TARJETAS = [
    {
        titulo: 'Ingresos',
        color: 'bg-[#16A34A]',
        dibujo: '<rect x="5" y="12" width="38" height="24" rx="5"/><circle cx="24" cy="24" r="6"/>' +
            '<path d="M12 19v.1M36 29v.1"/>',
        valor: reporte => precioCOP(reporte.ingresos)
    },
    {
        titulo: 'Pedidos',
        color: 'bg-[#EE5622]',
        dibujo: '<path d="M12 6h24v36l-6-4-6 4-6-4-6 4z"/><path d="M18 16h12M18 24h12M18 32h6"/>',
        valor: reporte => reporte.pedidos
    },
    {
        titulo: 'Productos vendidos',
        color: 'bg-[#661C1C]',
        dibujo: '<path d="M6 22a18 12 0 0 1 36 0z"/>' +
            '<path d="M7 29h34M8 35a5 5 0 0 0 5 4h22a5 5 0 0 0 5-4M11 29l5 3 6-3 6 3 6-3"/>',
        valor: reporte => reporte.unidades
    }
];

const CAJA = 'bg-[#F2EDEC] border-[2.5px] border-black shadow-[0_6px_14px_rgba(0,0,0,0.25)]';

/**
 * Ingresos, pedidos y productos vendidos de un periodo.
 * @param {object|null} reporte Respuesta del servidor, o null mientras llega
 * @returns {string} HTML
 */
function tarjetasDeVentas(reporte) {
    return `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4">
            ${TARJETAS.map(t => `
                <div class="${CAJA} rounded-[24px] p-3 lg:p-4 flex items-center gap-3">
                    <span class="${t.color} w-14 h-14 shrink-0 rounded-[16px] border-[2.5px] border-black flex
                        items-center justify-center">
                        <svg viewBox="0 0 48 48" class="w-9 h-9" fill="none" stroke="#fff" stroke-width="3.5"
                            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t.dibujo}</svg>
                    </span>
                    <div class="min-w-0">
                        <span class="block font-poppins text-[12px] lg:text-[13px] text-black/60">${t.titulo}</span>
                        <span class="block font-bagel text-black text-[20px] lg:text-[26px] leading-tight">
                            ${reporte ? t.valor(reporte) : '...'}</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

/**
 * Frase con el producto más vendido de hoy.
 * @param {object|null} hoy Reporte de hoy
 * @returns {string} HTML
 */
function notaDeHoy(hoy) {
    if (!hoy) return '';
    const primero = hoy.masVendidos[0];
    const texto = primero
        ? `Lo más vendido hoy: <b>${esc(primero.nombre)}</b>, ${contarUnidades(primero.unidades)}`
        : 'Hoy todavía no hay ventas';
    return `<p class="bg-[#F2EDEC] border-[2.5px] border-black rounded-full px-4 py-2 font-poppins text-[13px]
        text-black">${texto}</p>`;
}

/**
 * @param {number} n Cantidad
 * @returns {string} "1 unidad" o "5 unidades"
 */
function contarUnidades(n) {
    return `${n} ${n === 1 ? 'unidad' : 'unidades'}`;
}

/**
 * Campos Desde y Hasta con su botón, solo para el rango de fechas.
 * @param {{filtro: string, desde: string, hasta: string}} reportes Estado de los reportes
 * @returns {string} HTML
 */
function camposDeRango({ filtro, desde, hasta }) {
    if (filtro !== RANGO) return '';
    const campo = (id, etiqueta, valor) => `
        <label class="flex items-center gap-2 h-[44px] bg-white rounded-full border-[2px] border-black px-3
            font-poppins font-bold text-[13px] text-black">${etiqueta}
            <input type="date" id="${id}" value="${esc(valor)}" class="bg-transparent focus:outline-[#EE5622]" />
        </label>
    `;
    return `
        ${campo('reporte-desde', 'Desde', desde)}
        ${campo('reporte-hasta', 'Hasta', hasta)}
        ${UI.Button({ label: 'Consultar', size: 'sm', attrs: 'id="btn-consultar-reporte"', extraClasses: 'px-5' })}
    `;
}

/**
 * Lista de los productos más vendidos, con foto y una barra proporcional al primero.
 * @param {object|null} reporte Reporte del periodo elegido
 * @returns {string} HTML
 */
function productosMasVendidos(reporte) {
    const lista = reporte?.masVendidos || [];
    const filas = lista.map(p => `
        <li class="flex items-center gap-3 py-2 border-t border-black/10 first:border-t-0">
            <img src="${esc(p.imagen)}" alt="" class="w-[52px] h-[48px] shrink-0 object-cover rounded-[14px]
                border-2 border-black" />
            <span class="w-[110px] sm:w-[210px] shrink-0 font-poppins font-bold text-[13px] sm:text-[16px]
                leading-tight">${esc(p.nombre)}</span>
            <span class="flex-1 h-[20px] bg-white border-2 border-black rounded-full overflow-hidden"
                aria-hidden="true">
                <span class="block h-full bg-[#EE5622] rounded-full"
                    style="width:${Math.round((p.unidades / lista[0].unidades) * 100)}%"></span>
            </span>
            <span class="shrink-0 w-[76px] sm:w-[110px] text-right font-poppins font-bold text-[12px] sm:text-[14px]">
                ${contarUnidades(p.unidades)}</span>
        </li>
    `).join('');
    const vacio = reporte ? 'Sin ventas en estas fechas' : 'Consultando...';
    return `
        <section class="${CAJA} rounded-[28px] px-4 sm:px-6 py-4 text-black">
            <h2 class="font-bagel text-[22px] mb-1">Productos más vendidos</h2>
            ${filas ? `<ol>${filas}</ol>` : `<p class="font-poppins text-[14px]">${vacio}</p>`}
        </section>
    `;
}

export function renderAdminReports() {
    const reportes = Store.reportes;
    const aviso = reportes.error
        ? `<p role="alert" class="bg-white rounded-[16px] border-[2.5px] border-black px-4 py-3 font-poppins
            font-semibold text-[13px] text-[#B23A12]">${esc(reportes.error)}</p>`
        : '';

    const content = `
        <div class="w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col gap-4">
            ${aviso}
            <div class="flex flex-wrap items-center gap-3">
                ${UI.SectionTitle({ text: 'Ventas del día' })}
                ${notaDeHoy(reportes.hoy)}
            </div>
            ${tarjetasDeVentas(reportes.hoy)}

            <div class="flex flex-wrap items-center gap-3">
                ${UI.SectionTitle({ text: 'Filtrar' })}
                ${UI.Dropdown({
                    id: 'btn-toggle-reports-dropdown',
                    options: ['Mes', 'Semana', 'Día', 'Año', RANGO],
                    selected: reportes.filtro,
                    open: isReportsDropdownOpen,
                    optionAttr: 'data-select-report-filter'
                })}
                ${camposDeRango(reportes)}
            </div>
            ${tarjetasDeVentas(reportes.periodo)}
            ${productosMasVendidos(reportes.periodo)}
        </div>
    `;

    return UI.AdminLayout({
        title: 'Reporte',
        backAction: 'back-to-dashboard',
        backLabel: 'Volver al panel',
        content,
        contentClass: 'items-stretch justify-start pt-5 pb-16'
    });
}
