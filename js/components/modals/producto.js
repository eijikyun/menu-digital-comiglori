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
 * Fila con foto, nombre, lo que cuesta y su control a la derecha o debajo.
 * @param {{imagen: string, nombre: string, nota: string, extra?: string, control?: string}} datos Contenido
 * @returns {string} HTML
 */
function filaConFoto({ imagen, nombre, nota, extra = '', control = '' }) {
    return `
        <span class="flex items-center gap-3 w-full text-left">
            <img src="${imagen}" alt="" class="w-[80px] h-[76px] shrink-0 object-cover rounded-[18px]
                border-[1.5px] border-black" />
            <span class="flex-1 font-poppins text-black">
                <span class="block font-semibold text-[15px]">${nombre}</span>
                <span class="block text-[12.5px] text-[#555]">${nota}</span>
                ${extra}
            </span>
            ${control}
        </span>
    `;
}

/**
 * Texto de lo que suma o resta una opción.
 * @param {number} valor Pesos
 * @returns {string} "+500 COP", "-200 COP" o "Incluida"
 */
function textoDeAjuste(valor) {
    if (!valor) return 'Incluida';
    return `${valor > 0 ? '+' : ''}${valor.toLocaleString('en-US')} COP`;
}

/**
 * Botones de - y + de un añadido.
 * @param {{clave: string, nombre: string}} anadido Añadido
 * @param {number} cantidad Veces elegido
 * @returns {string} HTML
 */
function cantidadDeAnadido({ clave, nombre }, cantidad) {
    const boton = (delta, texto, accion) => `
        <button type="button" data-addon="${clave}" data-addon-delta="${delta}" aria-label="${accion} ${nombre}"
            class="w-[34px] h-[30px] rounded-full bg-[#EE5622] text-white font-bold cursor-pointer
                active:scale-95">${texto}</button>`;
    return `
        <span class="mt-1 inline-flex items-center gap-2 font-poppins font-bold text-[14px]">
            ${boton(-1, '-', 'Quitar')}<span class="w-4 text-center">${cantidad}</span>${boton(1, '+', 'Agregar')}
        </span>`;
}

/**
 * Tipo de arepa y añadidos; vacío si el producto no es una arepa.
 * @param {object} p Producto
 * @param {object} state Opciones elegidas
 * @returns {string} HTML
 */
function opcionesDeArepa(p, state) {
    if (p.tipo !== 'arepa') return '';
    const marca = activo => `
        <span aria-hidden="true" class="w-[26px] h-[26px] shrink-0 rounded-[8px] border-[2px] border-black flex
            items-center justify-center font-bold text-white ${activo ? 'bg-[#EE5622]' : 'bg-white'}">
            ${activo ? '✓' : ''}</span>`;
    const tipos = Store.TIPOS_AREPA.map(t => `
        <button type="button" data-set-option="tipo" data-value="${t.nombre}"
            aria-pressed="${state.tipo === t.nombre}" class="cursor-pointer">
            ${filaConFoto({
                imagen: t.imagen,
                nombre: t.nombre,
                nota: textoDeAjuste(t.ajuste),
                control: marca(state.tipo === t.nombre)
            })}
        </button>`).join('');
    const anadidos = Store.ANADIDOS.map(a => filaConFoto({
        imagen: a.imagen,
        nombre: a.nombre,
        nota: textoDeAjuste(a.precio),
        extra: cantidadDeAnadido(a, state.addons[a.clave])
    })).join('');
    return `
        <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Tipo de arepa</h3>
        <div class="flex flex-col gap-2.5 mb-3">${tipos}</div>
        <h3 class="font-poppins font-bold text-[17px] text-black mb-2">Añadidos</h3>
        <div class="flex flex-col gap-2.5 mb-3">${anadidos}</div>
    `;
}

/**
 * Desplegable de tamaños con lo que suma o resta cada uno; vacío si el producto no es una bebida.
 * @param {object} p Producto
 * @param {object} state Opciones elegidas
 * @returns {string} HTML
 */
function opcionesDeBebida(p, state) {
    if (p.tipo !== 'bebida') return '';
    const rotulo = nombre => {
        const { ajuste } = Store.TAMANOS.find(t => t.nombre === nombre);
        if (!ajuste) return nombre;
        return `${nombre} (${ajuste > 0 ? '+' : ''}${ajuste.toLocaleString('en-US')})`;
    };
    return `
                        <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Tamaño</h3>
                        <div class="mb-3 ${state.tamanoAbierto ? 'min-h-[180px]' : ''}">
                            ${UI.Dropdown({
                                id: 'btn-toggle-tamano',
                                options: Store.TAMANOS.map(t => t.nombre),
                                selected: state.tamano,
                                open: state.tamanoAbierto,
                                optionAttr: 'data-set-option="tamano" data-value',
                                rotulo
                            })}
                        </div>
                    `;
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
                        class="w-full h-[44px] shrink-0 bg-white border-[1.5px] border-black rounded-full px-4
                            font-poppins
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
    return `<div class="sticky bottom-0 shrink-0 w-full bg-[#1A1A1A] text-white rounded-[24px] p-3.5 pl-5
                        pr-3 flex items-center justify-between shadow-xl select-none">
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
                <div data-conserva-scroll
                    class="relative w-full max-w-[362px] max-h-[92vh] overflow-y-auto no-scrollbar bg-[#EFE9E7]
                    rounded-[28px] border-[2px] border-black p-5 pt-6 pb-5 shadow-2xl flex flex-col z-10">

                    <h2 class="font-poppins font-bold text-[25px] text-[#EE5622] leading-tight
                        mb-1">¿Cómo lo quieres?</h2>
                    <p class="font-poppins font-semibold text-[15px] text-black mb-2.5">${esc(p.title)}</p>

                    <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Ahora tienes:</h3>
                    <div class="flex flex-wrap items-center gap-1.5 mb-3">
                        ${etiquetasElegidas(etiquetas, state.quantity)}
                    </div>

                    ${selectorDeCantidad(state.quantity)}

                    ${opcionesDeArepa(p, state)}

                    ${opcionesDeBebida(p, state)}

                    ${notaParaCocina(state.note)}

                    ${barraDeTotal(totalFormatted)}

                </div>
            </div>
        `;
    }
};
