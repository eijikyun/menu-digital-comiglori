import { UI } from '../components/uiComponents.js';
import { Store, salidaDelPersonal } from '../store.js';

// Pantalla de Ventas: mesas por abrir, pedidos por aceptar y pedidos listos para entregar
export function renderSales() {
    const { pedidos, cargado } = Store.personal;
    // Primero las mesas que piden apertura, luego las ocupadas
    const orden = { Solicitada: 0, Ocupada: 1, Bloqueada: 2, Libre: 3 };
    const mesas = [...Store.personal.mesas].sort((x, y) => orden[x.estado] - orden[y.estado] || x.numero - y.numero);
    const pendientes = pedidos.filter(p => p.estado === 'Pendiente');
    const listos = pedidos.filter(p => p.estado === 'Listo');
    const fila = 'w-full flex flex-nowrap sm:flex-wrap items-start gap-4 overflow-x-auto sm:overflow-visible px-6 ' +
        'py-2 snap-x no-scrollbar';
    const vacio = (texto) => `<p class="font-poppins text-white text-[15px] px-6">${texto}</p>`;

    const content = `
        <section class="mb-6">
            <div class="px-6 mb-3">${UI.SectionTitle({
                text: 'Mesas',
                subtitle: 'Aprueba la mesa solo si ves a alguien sentado'
            })}</div>
            <div class="${fila}">
                ${mesas.map(mesa => UI.MesaCard({ mesa })).join('')}
            </div>
        </section>

        <section class="mb-6">
            <div class="px-6 mb-3">${UI.SectionTitle({ text: 'Pedidos por aceptar' })}</div>
            <div class="${fila}">
                ${pendientes.map(order => UI.SalesOrderCard({ order })).join('')
                    || vacio(cargado ? 'No hay pedidos pendientes' : 'Cargando pedidos...')}
            </div>
        </section>

        <section>
            <div class="px-6 mb-3">${UI.SectionTitle({ text: 'Listos para entregar' })}</div>
            <div class="${fila}">
                ${listos.map(order => UI.SalesOrderCard({ order })).join('') || vacio('Nada listo por ahora')}
            </div>
        </section>
    `;

    return UI.AdminLayout({ title: 'Ventas', ...salidaDelPersonal(), content });
}
