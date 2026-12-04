// Color y dibujo del icono de cada tipo de aviso
const ICONOS_DE_AVISO = {
    ok: ['bg-[#16A34A]', '<path d="M10 25l10 10 19-21"/>'],
    no: ['bg-[#DC2626]', '<path d="M13 13l22 22M35 13L13 35"/>'],
    espera: ['bg-[#EE5622]', '<circle cx="24" cy="24" r="17"/><path d="M24 14v11l8 5"/>'],
    cocina: [
        'bg-[#EE5622]',
        '<path d="M11 23h26v12a6 6 0 0 1-6 6H17a6 6 0 0 1-6-6z"/>' +
            '<path d="M5 27h6M37 27h6M8 23h32M19 15c-3-3 3-5 0-9M29 15c-3-3 3-5 0-9"/>'
    ]
};

/**
 * Círculo de color con el dibujo del aviso.
 * @param {'ok'|'no'|'espera'|'cocina'} tipo Qué se está avisando
 * @returns {string} HTML
 */
export function iconoDeAviso(tipo) {
    const [color, dibujo] = ICONOS_DE_AVISO[tipo];
    return `
        <span class="${color} w-[88px] h-[88px] shrink-0 self-center rounded-full border-[3px] border-black flex
            items-center justify-center">
            <svg viewBox="0 0 48 48" class="w-[52px] h-[52px]" fill="none" stroke="#fff" stroke-width="3.5"
                stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dibujo}</svg>
        </span>`;
}

/**
 * Marco común de los avisos de mesa y pedido.
 * @param {string} contenido HTML de adentro
 * @param {boolean} [centrado] Texto al centro, para los avisos con icono
 * @returns {string} HTML
 */
export function ventanaDeAviso(contenido, centrado = false) {
    return `
        <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4
            select-none" role="dialog" aria-modal="true">
            <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                aria-label="Cerrar" data-modal-close="true"></button>
            <div class="relative w-full max-w-[360px] bg-[#F7F7F7] rounded-[32px] border-[2.5px] border-black p-6
                shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col gap-4 z-10 ${centrado ? 'text-center' : ''}">
                ${contenido}
            </div>
        </div>
    `;
}

/**
 * Título con su línea naranja.
 * @param {string} texto Título
 * @returns {string} HTML
 */
export function tituloDeAviso(texto) {
    return `
        <h2 class="font-poppins font-extrabold text-black text-[24px] tracking-tight leading-tight">${texto}</h2>
        <div class="w-[150px] h-[5px] bg-[#EE5622] rounded-full -mt-2"></div>
    `;
}

/**
 * Título centrado de un aviso con icono.
 * @param {string} texto Título
 * @returns {string} HTML
 */
export function tituloCentrado(texto) {
    return `<h2 class="font-bagel text-black text-[28px] leading-tight">${texto}</h2>`;
}

/**
 * Párrafo de un aviso.
 * @param {string} texto Contenido
 * @returns {string} HTML
 */
export function parrafoDeAviso(texto) {
    return `<p class="font-poppins text-[15px] text-black leading-snug">${texto}</p>`;
}
