import { UI } from '../components/uiComponents.js';
import { Store, esc, salidaDelPersonal } from '../store.js';

// Pantalla de comandas de cocina
export function renderKitchen() {
    const currentOrder = Store.kitchenOrders.length > 0 ? Store.kitchenOrders[0] : null;

    const content = `
        <div class="w-full px-6 mb-4">
            ${UI.SectionTitle({ text: 'Pedidos' })}
        </div>

        <div class="w-full flex flex-nowrap sm:flex-wrap items-start justify-start gap-4 overflow-x-auto sm:overflow-visible px-6 py-2 snap-x snap-mandatory no-scrollbar">
            ${Store.kitchenOrders.map((order, idx) => UI.KitchenCard({ order, current: idx === 0 })).join('')}

            ${Store.kitchenOrders.length === 0 ? `
                <p class="w-full text-center py-12 font-bagel text-white text-[20px] drop-shadow-md">No hay pedidos pendientes</p>
            ` : ''}
        </div>

        <div class="w-full px-6 flex flex-col items-center mt-7">
            <p class="w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[760px] h-[54px] lg:h-[76px] bg-black rounded-full border-[2px] border-black shadow-md flex items-center justify-center px-4 font-bagel text-[18px] lg:text-[28px] tracking-wide leading-none">
                <span class="text-white">Actual:&nbsp;</span>
                <span class="text-[#EE5622] uppercase truncate">${currentOrder ? esc(currentOrder.title) : 'SIN PEDIDOS'}</span>
            </p>

            ${UI.Button({ label: 'Marcar Realizado', attrs: 'id="btn-kitchen-complete"', disabled: !currentOrder, extraClasses: 'w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[520px] mt-4 lg:mt-7' })}
        </div>
    `;

    return UI.AdminLayout({ title: 'Cocina', ...salidaDelPersonal(), content, contentClass: 'items-stretch justify-start pt-7 pb-16' });
}
