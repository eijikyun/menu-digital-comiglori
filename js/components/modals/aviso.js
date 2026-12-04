/**
 * Marco común de los avisos de mesa y pedido.
 * @param {string} contenido HTML de adentro
 * @returns {string} HTML
 */
export function ventanaDeAviso(contenido) {
    return `
        <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4
            select-none" role="dialog" aria-modal="true">
            <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                aria-label="Cerrar" data-modal-close="true"></button>
            <div class="relative w-full max-w-[360px] bg-[#F7F7F7] rounded-[32px] border-[2.5px] border-black p-6
                shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col gap-4 z-10">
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
 * Párrafo de un aviso.
 * @param {string} texto Contenido
 * @returns {string} HTML
 */
export function parrafoDeAviso(texto) {
    return `<p class="font-poppins text-[15px] text-black leading-snug">${texto}</p>`;
}
