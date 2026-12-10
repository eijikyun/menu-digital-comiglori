import { Store, salidaDelPersonal } from '../store.js';
import { UI } from '../components/uiComponents.js';

/**
 * Botones para cambiar entre las tres listas, con cuántos elementos esperan en cada una.
 * @param {string} activa Lista que se está viendo
 * @param {{id: string, texto: string}[]} pestanas Las tres listas
 * @returns {string} HTML
 */
function barraDePestanas(activa, pestanas) {
    return pestanas.map(p => UI.Button({
        label: p.texto,
        variant: p.id === activa ? 'orange' : 'white',
        size: 'sm',
        attrs: `data-ventas-pestana="${p.id}" aria-pressed="${p.id === activa}"`,
        extraClasses: 'px-4'
    })).join('');
}

// Pantalla de Ventas: pedidos por aceptar, mesas por abrir y pedidos listos para entregar
export function renderSales() {
    const { pedidos, cargado } = Store.personal;
    // Primero las mesas que piden apertura, luego las ocupadas
    const orden = { Solicitada: 0, Ocupada: 1, Bloqueada: 2, Libre: 3 };
    const mesas = [...Store.personal.mesas].sort((x, y) => orden[x.estado] - orden[y.estado] || x.numero - y.numero);
    const pendientes = pedidos.filter(p => p.estado === 'Pendiente');
    const listos = pedidos.filter(p => p.estado === 'Listo');
    const vacio = (texto) => `<p class="font-poppins text-white text-[15px]">${texto}</p>`;
    const porAprobar = mesas.filter(m => m.estado === 'Solicitada').length;
    const cargando = cargado ? '' : 'Cargando pedidos...';

    const listas = {
        pendientes: {
            titulo: 'Pedidos',
            nota: 'Recuerda verificar bien los pedidos',
            texto: `Pedidos por aceptar (${pendientes.length})`,
            tarjetas: pendientes.map(order => UI.PendingOrderCard({ order })).join('')
                || vacio(cargando || 'No hay pedidos pendientes')
        },
        mesas: {
            titulo: 'Mesas',
            nota: 'Aprueba la mesa solo si ves a alguien sentado',
            texto: `Mesas (${porAprobar} por aprobar)`,
            tarjetas: mesas.map(mesa => UI.MesaCard({ mesa })).join('')
        },
        listos: {
            titulo: 'Listos para entregar',
            texto: `Listos para entregar (${listos.length})`,
            tarjetas: listos.map(order => UI.SalesOrderCard({ order })).join('') || vacio('Nada listo por ahora')
        }
    };
    const activa = listas[Store.pestanaVentas];

    const content = `
        <div class="px-4 sm:px-6 mb-4 flex flex-wrap items-center gap-3">
            ${UI.SectionTitle({ text: activa.titulo, subtitle: activa.nota })}
            ${barraDePestanas(Store.pestanaVentas, Object.entries(listas).map(([id, l]) => ({ id, texto: l.texto })))}
        </div>
        <div class="w-full flex flex-wrap items-start gap-4 lg:gap-6 px-4 sm:px-6 py-2">
            ${activa.tarjetas}
        </div>
    `;

    return UI.AdminLayout({
        title: 'Ventas',
        ...salidaDelPersonal(),
        content,
        contentClass: 'items-stretch justify-start pt-7 pb-16'
    });
}
