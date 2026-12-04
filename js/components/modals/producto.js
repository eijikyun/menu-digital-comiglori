import { Store, esc } from '../../store.js';
import { UI } from '../uiComponents.js';

/**
 * Clases de una opción de "¿Cómo lo quieres?".
 * @param {boolean} activo Si está elegida
 * @returns {string} Clases CSS
 */
function claseDeChip(activo) {
    return 'h-[34px] px-4 rounded-full border-[2px] border-black font-poppins font-semibold ' +
        'text-[13px] cursor-pointer transition-all active:scale-95 ' +
        (activo ? 'bg-[#EE5622] text-white' : 'bg-white text-black');
}

/**
 * Etiquetas de lo que lleva el producto.
 * @param {string[]} etiquetas Opciones elegidas
 * @param {number} cantidad Unidades
 * @returns {string} HTML
 */
function etiquetasElegidas(etiquetas, cantidad) {
    return `${etiquetas.map(t => `<span class="inline-flex items-center h-[22px] bg-[#EE5622] text-white
                            text-[11.5px] font-poppins font-semibold px-2.5 rounded-full">${t}</span>`).join('')}
                        <span class="inline-flex items-center h-[22px] bg-[#EE5622] text-white text-[11.5px]
                            font-poppins font-semibold px-2.5 rounded-full">x${cantidad}</span>`;
}

/**
 * Tipo de arepa y añadidos; vacío si el producto no es una arepa.
 * @param {object} p Producto
 * @param {object} state Opciones elegidas
 * @returns {string} HTML
 */
function opcionesDeArepa(p, state) {
    return p.tipo === 'arepa' ? `
                        <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Tipo de arepa</h3>
                        <div class="flex gap-2 mb-3">
                            ${Store.TIPOS_AREPA.map(t => `<button type="button" data-set-option="tipo"
                                data-value="${t.nombre}" class="${claseDeChip(state.tipo === t.nombre)}">${t.nombre}${
                                    t.ajuste ? ` (${t.ajuste.toLocaleString('en-US')})` : ''
                                }</button>`).join('')}
                        </div>
                        <h3 class="font-poppins font-bold text-[17px] text-black mb-2">Añadidos</h3>
                        <div class="flex flex-col space-y-2.5 mb-3">
                            ${Store.ANADIDOS.map(a => UI.Checkbox({
                                checked: state.addons[a.clave],
                                label: `${a.nombre} (+${a.precio.toLocaleString('en-US')} COP)`,
                                extraAttributes: `data-toggle-addon="${a.clave}"`
                            })).join('')}
                        </div>
                    ` : '';
}

/**
 * Tamaños; vacío si el producto no es una bebida.
 * @param {object} p Producto
 * @param {object} state Opciones elegidas
 * @returns {string} HTML
 */
function opcionesDeBebida(p, state) {
    return p.tipo === 'bebida' ? `
                        <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Tamaño</h3>
                        <div class="flex flex-wrap gap-2 mb-3">
                            ${Store.TAMANOS.map(t => `<button type="button" data-set-option="tamano"
                                data-value="${t.nombre}"
                                class="${claseDeChip(state.tamano === t.nombre)}">${t.nombre}</button>`).join('')}
                        </div>
                    ` : '';
}

/**
 * Botones para cambiar la cantidad.
 * @param {number} cantidad Unidades
 * @returns {string} HTML
 */
function selectorDeCantidad(cantidad) {
    return `<h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">
                        Cantidad
                    </h3>

                    <div class="inline-flex items-center gap-1.5 h-[42px] border-[1.5px] border-black rounded-[14px]
                        px-1 py-0.5 select-none self-start mb-3">
                        <button
                            type="button"
                            data-modal-qty-return="true"
                            class="h-[32px] bg-[#581E19] hover:bg-[#431612] text-white text-[11.5px] font-poppins px-3
                                rounded-full flex items-center justify-center cursor-pointer transition-all
                                active:scale-95"
                        >
                            Devolver todo
                        </button>

                        <button
                            type="button"
                            data-modal-qty-delta="-1"
                            class="w-[28px] h-[32px] bg-[#EE5622] hover:bg-[#d94716] text-white text-[16px] font-poppins
                                font-bold rounded-full flex items-center justify-center cursor-pointer transition-all
                                active:scale-95"
                        >
                            -
                        </button>

                        <div class="h-[32px] bg-[#EE5622] text-white text-[11.5px] font-poppins font-semibold px-3
                            rounded-full flex items-center justify-center">
                            Cantidad: ${cantidad}
                        </div>

                        <button
                            type="button"
                            data-modal-qty-delta="1"
                            class="w-[28px] h-[32px] bg-[#EE5622] hover:bg-[#d94716] text-white text-[16px] font-poppins
                                font-bold rounded-full flex items-center justify-center cursor-pointer transition-all
                                active:scale-95"
                        >
                            +
                        </button>
                    </div>`;
}

/**
 * Campo del mensaje para cocina.
 * @param {string} nota Texto ya escrito
 * @returns {string} HTML
 */
function notaParaCocina(nota) {
    return `<h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">
                        Detalles
                    </h3>

                    <input
                        id="modal-kitchen-note"
                        type="text"
                        value="${esc(nota || '')}"
                        placeholder="Mensaje para cocina"
                        class="w-full h-[44px] bg-white border-[1.5px] border-black rounded-full px-4 font-poppins
                            text-[14px] text-black placeholder-[#9E9E9E] outline-none shadow-sm focus:border-[#EE5622]
                            mb-4"
                    />`;
}

/**
 * Total del producto y botón para agregarlo.
 * @param {string} total Precio ya formateado
 * @returns {string} HTML
 */
function barraDeTotal(total) {
    return `<div class="w-full bg-[#1A1A1A] text-white rounded-[24px] p-3.5 pl-5 pr-3 flex items-center
                        justify-between shadow-xl select-none">
                        <div class="flex flex-col">
                            <span class="font-poppins text-[12px] text-[#A0A0A0] block leading-tight">total:</span>
                            <span class="font-poppins font-bold text-[18px] text-white block leading-tight mt-0.5">
                                ${total}
                            </span>
                        </div>

                        <button
                            type="button"
                            id="btn-modal-confirm-add"
                            class="h-[46px] bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-bold
                                text-[14px] px-5 rounded-full flex items-center justify-center cursor-pointer
                                transition-all active:scale-95 shadow"
                        >
                            Agregar al carrito
                        </button>
                    </div>`;
}

// Ventana de personalización del producto
export const MODALES_DE_PRODUCTO = {
    /**
     * Modal 1: personalización de producto.
     * @returns {string} HTML
     */
    product_options() {
        const p = Store.selectedProduct || Store.products[0];
        const state = Store.productModal || {
            quantity: 1,
            addons: { queso: false, carne: false },
            tipo: 'Aliñada',
            tamano: 'Mediano',
            note: ''
        };
        const { precio, etiquetas } = Store.calcularOpciones(p, state);
        const totalFormatted = `${(precio * state.quantity).toLocaleString('en-US')} COP`;

        return `
            <div id="modal-product-options-overlay" class="fixed inset-0 bg-black/60 z-50 flex items-center
                justify-center p-4 select-none">
                <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                    aria-label="Cerrar" data-modal-close="true"></button>
                <div class="relative w-full max-w-[362px] max-h-[92vh] overflow-y-auto no-scrollbar bg-[#EFE9E7]
                    rounded-[28px] border-[2px] border-black p-5 pt-6 pb-5 shadow-2xl flex flex-col z-10">

                    <h2 class="font-poppins font-bold text-[25px] text-[#EE5622] leading-tight
                        mb-1">¿Cómo lo quieres?</h2>
                    <p class="font-poppins font-semibold text-[15px] text-black mb-2.5">${esc(p.title)}</p>

                    <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Ahora tienes:</h3>
                    <div class="flex flex-wrap items-center gap-1.5 mb-3">
                        ${etiquetasElegidas(etiquetas, state.quantity)}
                    </div>

                    ${opcionesDeArepa(p, state)}

                    ${opcionesDeBebida(p, state)}

                    ${selectorDeCantidad(state.quantity)}

                    ${notaParaCocina(state.note)}

                    ${barraDeTotal(totalFormatted)}

                </div>
            </div>
        `;
    }
};
