import { Store, CATEGORIES, STOCK_CRITICO, esc } from '../store.js';
import { UI } from '../components/uiComponents.js';

// Pantalla de inventario de administrador

// Estado local para alternar el modo de eliminación
let isDeleteMode = false;

export function setInventoryDeleteMode(val) {
    isDeleteMode = val;
}

export function getInventoryDeleteMode() {
    return isDeleteMode;
}

export function renderAdminInventory() {
    const categories = Store.categories && Store.categories.length > 0
        ? Store.categories
        : CATEGORIES;

    const sections = categories.map(cat => ({
        category: cat,
        items: Store.products.filter(p => (p.category || '').toLowerCase() === cat.toLowerCase())
    }));

    const botonCuadrado = 'w-[52px] h-[52px] lg:w-[64px] lg:h-[64px] text-white rounded-[18px] border-[2.5px] ' +
        'border-black flex items-center justify-center shadow-md cursor-pointer transition-all active:scale-90 ' +
        'flex-shrink-0 font-poppins font-bold leading-none';

    const content = `
        <div class="w-full max-w-5xl lg:max-w-none mx-auto flex flex-col">

            <div class="flex items-center justify-between gap-3 w-full mb-4">
                <h2 class="flex-1 lg:flex-none lg:w-[460px] h-[52px] lg:h-[64px] bg-black rounded-full border-[2px]
                    border-black px-6 flex items-center shadow-lg font-bagel text-white text-[22px] lg:text-[30px]
                    tracking-wide leading-none pt-0.5">
                    Productos
                </h2>

                <button type="button" id="btn-inventory-toggle-delete" aria-pressed="${isDeleteMode}"
                    title="${isDeleteMode ? 'Desactivar modo eliminar' : 'Activar modo eliminar'}"
                    class="${botonCuadrado} text-[28px] bg-[#581E19] hover:bg-[#451612]
                        ${isDeleteMode ? 'ring-4 ring-[#EE5622] scale-105' : ''}">-</button>

                <button type="button" id="btn-inventory-new-product" title="Nuevo Producto"
                    class="${botonCuadrado} text-[26px] bg-[#EE5622] hover:bg-[#d94716]">+</button>
            </div>

            <p class="inline-block bg-black text-white font-poppins font-medium text-[13px] rounded-full px-4 py-2
                mb-4">
                Usa − y + para actualizar las existencias. En rojo: stock crítico, ${STOCK_CRITICO} unidades o menos.
            </p>

            <div class="space-y-6 mt-1 pb-16">
                ${sections.map(sec => `
                    <section class="flex flex-col">
                        <h2 class="font-bagel text-white text-[24px] lg:text-[30px] tracking-wide mb-3
                            leading-none">${esc(sec.category)}</h2>
                        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-5
                            justify-items-center">
                            ${sec.items.map(prod => UI.InventoryCard({
                                product: prod,
                                deleteMode: isDeleteMode,
                                stockCritico: STOCK_CRITICO
                            })).join('')}
                        </div>
                    </section>
                `).join('')}
            </div>

        </div>
    `;

    return UI.AdminLayout({
        title: 'Inventario',
        backAction: 'back-to-dashboard',
        backLabel: 'Volver al panel',
        content,
        outerClass: 'flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-5',
        contentClass: 'items-stretch justify-start'
    });
}
