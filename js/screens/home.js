import { Store, CATEGORIES, CATEGORY_IMAGES, esc } from '../store.js';
import { UI } from '../components/uiComponents.js';
import { Icons } from '../components/icons.js';

// Pantalla principal del menú
export function renderHome() {
    const categories = Store.categories || CATEGORIES;

    return `
        <div class="w-full min-h-screen bg-[#F2EDEC] flex flex-col select-none pb-32">

            <header class="w-full max-w-2xl mx-auto px-4 pt-5 pb-3 flex items-center gap-3">
                <button type="button" id="btn-abrir-busqueda" aria-label="Buscar productos"
                    class="flex-1 h-[54px] bg-[#EFECE8] rounded-full border border-[#E2DDD7] px-4 flex items-center
                        shadow-sm cursor-pointer">
                    <span class="mr-3 flex-shrink-0">${Icons.searchOrange('w-7 h-7')}</span>
                    <span class="font-bagel text-[20px] text-[#D6CCC2] tracking-wide pt-0.5">Buscar</span>
                </button>

                <button type="button" id="btn-go-admin" title="Acceso Administración" aria-label="Acceso del personal"
                    class="w-[54px] h-[54px] rounded-[18px] border-[2.5px] border-black bg-[#F5F2F0] flex items-center
                        justify-center shadow-sm transition-transform active:scale-90 cursor-pointer flex-shrink-0
                        overflow-hidden relative">
                    <img src="./assets/ic_perfil1.png" alt="" class="w-full h-full object-cover scale-[1.38]
                        pointer-events-none" />
                </button>
            </header>

            ${UI.AvisoMesa({ mesa: Store.mesa })}

            <nav class="w-full max-w-2xl mx-auto px-4 my-2.5 overflow-x-auto no-scrollbar" aria-label="Categorías">
                <div class="flex items-center gap-5 sm:gap-6 py-1">
                    ${categories.map(cat => UI.CategoryItem({ name: cat, image: CATEGORY_IMAGES[cat] })).join('')}
                </div>
            </nav>

            <main class="w-full max-w-2xl mx-auto px-4 space-y-6 mt-3">
                ${categories.map(cat => {
                    const items = Store.products.filter(p => (p.category || '').toLowerCase() === cat.toLowerCase());
                    if (items.length === 0) return '';
                    return `
                        <section>
                            <h2 class="font-bagel text-black text-[24px] tracking-wide mb-3 capitalize">${esc(cat)}</h2>
                            <div class="grid grid-cols-2 gap-3.5 sm:gap-5">
                                ${items.map(p => UI.ProductCard({ product: p })).join('')}
                            </div>
                        </section>
                    `;
                }).join('')}
            </main>

        </div>
    `;
}
