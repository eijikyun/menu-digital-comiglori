import { UI } from '../components/uiComponents.js';
import { Store, salidaDelPersonal } from '../store.js';

// Pantalla de ventas y caja
export function renderSales() {
    const content = `
        <div class="w-full px-6 mb-5">
            ${UI.SectionTitle({ text: 'Pedidos', subtitle: 'Recuerda verificar bien los pedidos' })}
        </div>

        <div class="w-full flex flex-nowrap sm:flex-wrap items-start justify-start gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible px-6 py-2 snap-x snap-mandatory no-scrollbar">
            ${Store.salesOrders.map(order => UI.SalesOrderCard({ order })).join('')}

            ${Store.salesOrders.length === 0 ? `
                <p class="w-full text-center py-16 font-bagel text-white text-[20px] drop-shadow-md">No hay pedidos pendientes</p>
            ` : ''}
        </div>
    `;

    return UI.AdminLayout({ title: 'Ventas', ...salidaDelPersonal(), content });
}
