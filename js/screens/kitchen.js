import { Store, salidaDelPersonal, esc } from '../store.js';
import { UI } from '../components/uiComponents.js';

// Pantalla de Cocina: pedidos aceptados por Ventas, del más antiguo al más nuevo

/**
 * Una línea del pedido actual con su cantidad, sus opciones y la nota del cliente.
 * @param {object} linea Línea del pedido
 * @returns {string} HTML
 */
function lineaDelActual(linea) {
    const unidades = `${linea.cantidad} ${linea.cantidad === 1 ? 'unidad' : 'unidades'}`;
    const opciones = linea.opciones ? `, ${esc(linea.opciones)}` : '';
    const nota = linea.nota ? `<span class="block text-[#FFB59A]">Nota: ${esc(linea.nota)}</span>` : '';
    return `<li><b>${esc(linea.nombre_producto)}</b>: ${unidades}${opciones}${nota}</li>`;
}

/**
 * Detalle del pedido elegido y el botón grande para marcarlo.
 * @param {object} pedido Pedido actual
 * @returns {string} HTML
 */
function pedidoActual(pedido) {
    const destino = pedido.tipo_pedido === 'Mesa' ? `Mesa ${pedido.mesa}` : pedido.tipo_pedido;
    return `
        <section aria-live="polite" class="mx-4 sm:mx-6 mt-4 max-w-[800px] bg-black rounded-[40px] px-6 py-4
            text-white shadow-lg">
            <h2 class="font-bagel text-[22px] lg:text-[30px] leading-tight">Actual:
                <span class="text-[#EE5622] uppercase">${esc(pedido.lineas[0].nombre_producto)}</span></h2>
            <p class="font-poppins font-bold text-[14px] lg:text-[16px]">
                Pedido ${pedido.id_pedido}, ${esc(destino)}</p>
            <ul class="font-poppins text-[14px] lg:text-[16px]">${pedido.lineas.map(lineaDelActual).join('')}</ul>
        </section>
        <button type="button" data-pedido-accion="listo" data-pedido-id="${pedido.id_pedido}"
            class="self-center mt-5 bg-[#EE5622] text-white font-poppins font-bold text-[22px] lg:text-[30px]
                rounded-[24px] border-[6px] border-black px-8 lg:px-16 py-4 shadow-lg cursor-pointer
                active:scale-95 transition-transform">Marcar Realizado</button>
    `;
}

export function renderKitchen() {
    const { pedidos, cargado } = Store.personal;
    // Si el elegido ya salió de la cola, el actual vuelve a ser el más antiguo
    const actual = pedidos.find(p => p.id_pedido === Store.pedidoDeCocina) || pedidos[0];

    const cola = `
        <div class="w-full flex items-start gap-4 lg:gap-6 overflow-x-auto px-4 sm:px-6 py-3 snap-x scroll-px-4 sm:scroll-px-6 no-scrollbar">
            ${pedidos.map(order => UI.KitchenCard({ order, elegido: order === actual })).join('')}
        </div>
        ${actual ? pedidoActual(actual) : ''}
    `;
    const vacio = `
        <p class="w-full text-center py-12 font-bagel text-white text-[20px] drop-shadow-md">
            ${cargado ? 'No hay pedidos en preparación' : 'Cargando pedidos...'}</p>
    `;

    return UI.AdminLayout({
        title: 'Cocina',
        ...salidaDelPersonal(),
        content: `
            <div class="px-4 sm:px-6 mb-2">${UI.SectionTitle({ text: 'Pedidos' })}</div>
            ${actual ? cola : vacio}
        `,
        contentClass: 'items-stretch justify-start pt-7 pb-16'
    });
}
