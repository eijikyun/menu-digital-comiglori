import { Store, esc } from '../store.js';
import { UI } from '../components/uiComponents.js';
import { Icons } from '../components/icons.js';

// Pantalla de búsqueda: el campo arriba y debajo los productos que coinciden

/**
 * Deja el texto en minúsculas y sin tildes, para que "cafe" encuentre "Café".
 * @param {string} texto Texto
 * @returns {string} Texto comparable
 */
function sinTildes(texto) {
    return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
}

export function renderSearch() {
    const buscado = sinTildes(Store.searchQuery);
    const encontrados = buscado ? Store.products.filter(p => sinTildes(p.title).includes(buscado)) : [];
    const aviso = (texto) => `<p role="status" class="font-poppins text-[15px] text-black/60 text-center
        py-10">${texto}</p>`;
    let resultados = aviso('Escribe el nombre de un producto');
    if (encontrados.length) {
        resultados = `<div class="grid grid-cols-2 gap-3.5 sm:gap-5">
            ${encontrados.map(p => UI.ProductCard({ product: p })).join('')}
        </div>`;
    } else if (buscado) {
        resultados = aviso(`No encontramos "${esc(Store.searchQuery)}"`);
    }

    return `
        <div class="w-full min-h-screen bg-[#F2EDEC] flex flex-col select-none pb-16">
            <header class="w-full max-w-2xl mx-auto px-4 pt-5 pb-4">
                <div class="h-[54px] bg-[#EFECE8] rounded-full border border-[#C9C3BD] px-3 flex items-center
                    gap-3 shadow-md">
                    <button type="button" data-action="back-to-home" aria-label="Volver al menú"
                        class="shrink-0 cursor-pointer active:scale-90">${Icons.arrowBackGreyCircle('w-8 h-8')}</button>
                    <input id="input-busqueda" type="text" inputmode="search" value="${esc(Store.searchQuery)}"
                        placeholder="Buscar"
                        aria-label="Buscar productos" autocomplete="off"
                        class="w-full bg-transparent font-bagel text-[20px] text-black placeholder-[#D6CCC2]
                            focus:outline-none tracking-wide pt-0.5" />
                </div>
            </header>
            <main class="w-full max-w-2xl mx-auto px-4">${resultados}</main>
        </div>
    `;
}
