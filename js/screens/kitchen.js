import { Store, salidaDelPersonal } from '../store.js';
import { UI } from '../components/uiComponents.js';

// Pantalla de Cocina: pedidos aceptados por Ventas, del más antiguo al más nuevo
export function renderKitchen() {
    const { pedidos, cargado } = Store.personal;

    const content = `
        <div class="w-full px-6 mb-4">
            ${UI.SectionTitle({
                text: 'Pedidos en preparación',
                subtitle: 'El primero de la izquierda es el más antiguo'
            })}
        </div>

        <div class="w-full flex flex-nowrap sm:flex-wrap items-start justify-start gap-4 overflow-x-auto
            sm:overflow-visible px-6 py-2 snap-x snap-mandatory no-scrollbar">
            ${pedidos.map(order => UI.KitchenCard({ order })).join('')}

            ${pedidos.length === 0 ? `
                <p class="w-full text-center py-12 font-bagel text-white text-[20px]
                    drop-shadow-md">${cargado ? 'No hay pedidos en preparación' : 'Cargando pedidos...'}</p>
            ` : ''}
        </div>
    `;

    return UI.AdminLayout({
        title: 'Cocina',
        ...salidaDelPersonal(),
        content,
        contentClass: 'items-stretch justify-start pt-7 pb-16'
    });
}
