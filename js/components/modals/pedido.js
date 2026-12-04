import { Store, esc } from '../../store.js';

/**
 * Mesa y nombre, o si el pedido es a domicilio o para recoger.
 * @param {boolean} enMesa Si la mesa está abierta
 * @param {boolean} conEnvio Si se cobra domicilio
 * @returns {string} HTML
 */
function datosDeEntrega(enMesa, conEnvio) {
    return enMesa ? `
                        <p class="font-poppins font-bold text-[15px] text-[#EE5622]
                            mb-2">Pedido para la mesa ${Store.mesa.numero}</p>
                        <label for="input-customer-name" class="font-poppins font-semibold text-[13px] text-black
                            mb-1">Tu nombre, para entregarte el pedido</label>
                        <div class="w-full h-[46px] bg-white rounded-[16px] border-[2px] border-black px-4 flex
                            items-center mb-5 shadow-sm">
                            <input id="input-customer-name" type="text" maxlength="60" autocomplete="given-name"
                                placeholder="Ingresa tu nombre" value="${esc(Store.customerName || '')}"
                                class="w-full bg-transparent font-poppins text-[15px] text-black
                                    placeholder:text-[#888888] placeholder:font-normal focus:outline-none" />
                        </div>
                    ` : `
                        <p class="font-poppins
                            font-bold
                            text-[15px]
                            text-[#EE5622]
                            mb-4">${conEnvio ? 'A domicilio' : 'Para recoger'} · ${
                                esc(Store.sesion ? Store.sesion.nombre : '')
                            }</p>
                    `;
}

/**
 * Un producto del carrito con su precio y sus opciones.
 * @param {object} item Línea del carrito
 * @returns {string} HTML
 */
function lineaDeFactura(item) {
    return `
                            <div class="flex flex-col w-full select-none">
                                <div class="flex items-center justify-between font-poppins text-[15px] sm:text-[16px]
                                    text-black font-medium leading-tight">
                                    <span class="truncate pr-2">${esc(item.title)} &nbsp; <span class="font-normal
                                        text-[14px]">x${item.qty}</span></span>
                                    <span class="font-normal
                                        flex-shrink-0">${(item.price * item.qty).toLocaleString('en-US')}</span>
                                </div>
                                <div class="h-[4.5px] w-[70%] max-w-[220px] bg-[#9CA3AF] rounded-full mt-1 mb-1"></div>

                                ${item.tag && !item.tag.startsWith('x') ? `
                                    <div class="font-poppins text-[13px] text-[#888888] font-medium leading-tight pl-0.5
                                        mt-0.5">
                                        ${esc(item.tag)}
                                    </div>
                                    <div class="h-[4px] w-[55%] max-w-[170px] bg-[#9CA3AF] rounded-full mt-1
                                        mb-1"></div>
                                ` : ''}
                            </div>
                        `;
}

/**
 * Renglón del costo de envío; vacío si no hay domicilio.
 * @param {boolean} conEnvio Si se cobra domicilio
 * @returns {string} HTML
 */
function lineaDeEnvio(conEnvio) {
    return conEnvio ? `
                            <div class="flex flex-col w-full select-none pt-1">
                                <div class="flex items-center justify-between font-poppins text-[15px] sm:text-[16px]
                                    text-black font-medium leading-tight">
                                    <span class="truncate pr-2">Envío: &nbsp; <span class="font-normal text-[14px]
                                        text-gray-700">${esc(Store.deliveryAddress)}</span></span>
                                    <span class="font-normal flex-shrink-0">2,000</span>
                                </div>
                                <div class="h-[4.5px] w-[70%] max-w-[220px] bg-[#9CA3AF] rounded-full mt-1 mb-1"></div>
                            </div>
                        ` : '';
}

// Ventanas del domicilio y la factura
export const MODALES_DE_PEDIDO = {
    /**
     * Modal 2: pregunta de domicilio.
     * @returns {string} HTML
     */
    delivery_question() {
        return `
            <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 select-none">
                <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                    aria-label="Cerrar" data-modal-close="true"></button>

                <div class="relative w-full max-w-[340px] sm:max-w-[360px] bg-[#F7F7F7] rounded-[38px] p-7 pt-8 pb-9
                    shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col items-start z-10">
                    <h2 class="font-poppins font-extrabold text-black text-[28px] sm:text-[30px] tracking-tight
                        leading-none text-left">
                        ¿Será domicilio?
                    </h2>
          
                    <div class="w-[170px] h-[5px] bg-[#EE5622] rounded-full mt-2 mb-8"></div>

                    <div class="flex items-center justify-center gap-6 sm:gap-7 w-full mt-1">
                        <button
                            type="button"
                            id="btn-delivery-yes"
                            class="w-[100px] sm:w-[110px] h-[64px] bg-[#EE5622] hover:bg-[#d94716] text-white
                                font-poppins font-bold text-[22px] rounded-[22px] border-[2.5px] border-black
                                shadow-[0_6px_16px_rgba(0,0,0,0.25)] flex items-center justify-center
                                transition-transform active:scale-95 cursor-pointer"
                        >
                            Sí
                        </button>

                        <button
                            type="button"
                            id="btn-delivery-no"
                            class="w-[100px] sm:w-[110px] h-[64px] bg-[#752814] hover:bg-[#5e1f0e] text-white
                                font-poppins font-bold text-[22px] rounded-[22px] border-[2.5px] border-black
                                shadow-[0_6px_16px_rgba(0,0,0,0.25)] flex items-center justify-center
                                transition-transform active:scale-95 cursor-pointer"
                        >
                            No
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Modal 3: ingreso de dirección de domicilio.
     * @returns {string} HTML
     */
    delivery_address() {
        return `
            <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 select-none">
                <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                    aria-label="Cerrar" data-modal-close="true"></button>

                <div class="relative w-full max-w-[360px] sm:max-w-[400px] bg-[#F7F7F7] rounded-[38px] p-7 pt-8 pb-9
                    shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col items-start z-10">
                    <h2 class="font-poppins font-extrabold text-black text-[26px] sm:text-[28px] tracking-tight
                        leading-none text-left">
                        Ingresa tu domicilio
                    </h2>
          
                    <div class="w-[210px] h-[5px] bg-[#EE5622] rounded-full mt-2 mb-8"></div>

                    <div class="flex items-center gap-3 w-full mt-1">
                        <div class="flex-1 h-[54px] bg-white rounded-[20px] border-[2.5px] border-black px-4 flex
                            items-center shadow-sm">
                            <input
                                id="input-delivery-address"
                                type="text"
                                placeholder="Calle, número y barrio"
                                maxlength="200"
                                value="${esc(Store.deliveryAddress || '')}"
                                class="w-full bg-transparent font-poppins text-[16px] text-black
                                    placeholder:text-[#888888] placeholder:font-normal focus:outline-none text-center"
                            />
                        </div>

                        <button
                            type="button"
                            id="btn-submit-delivery-address"
                            class="h-[54px] px-6 sm:px-7 bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins
                                font-bold text-[18px] rounded-[20px] border-[2.5px] border-black
                                shadow-[0_6px_16px_rgba(0,0,0,0.25)] flex items-center justify-center
                                transition-transform active:scale-95 cursor-pointer flex-shrink-0"
                        >
                            Enviar
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Modal 4: factura y resumen del pedido.
     * @returns {string} HTML
     */
    order_invoice() {
        const subtotal = Store.cartItems.reduce((acc, i) => acc + (i.price * i.qty), 0);
        const enMesa = Store.mesa && Store.mesa.estado === 'Aprobada';
        const conEnvio = !enMesa && Store.isDelivery;
        const total = subtotal + (conEnvio ? 2000 : 0);

        return `
            <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 select-none">
                <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                    aria-label="Cerrar" data-modal-close="true"></button>

                <div class="relative w-full max-w-[360px] sm:max-w-[390px] bg-[#F7F7F7] rounded-[38px] p-6 sm:p-7 pt-7
                    pb-8 shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col items-start z-10 max-h-[92vh]
                    overflow-y-auto no-scrollbar">
          
                    <h2 class="font-poppins font-extrabold text-black text-[25px] sm:text-[27px] tracking-tight
                        leading-tight text-left">
                        Estos son tus productos
                    </h2>

                    <div class="w-[190px] h-[5px] bg-[#EE5622] rounded-full mt-1.5 mb-3.5"></div>

                    <div class="flex items-center gap-2 mb-4">
                        <img
                            src="./assets/ic_comiglori_logo.png"
                            alt="Comiglori"
                            class="w-[28px] h-[28px] object-contain"
                        />
                        <span class="font-poppins font-black text-black text-[21px] tracking-tight leading-none">
                            Comiglori
                        </span>
                    </div>

                    ${datosDeEntrega(enMesa, conEnvio)}

                    <div class="w-full space-y-3 mb-2">
                        ${Store.cartItems.map(lineaDeFactura).join('')}

                        ${lineaDeEnvio(conEnvio)}
                    </div>

                    <div class="w-full my-5">
                        <span class="font-poppins font-black text-black text-[22px] sm:text-[24px] tracking-tight">
                            TOTAL &nbsp; ${total.toLocaleString('en-US')}
                        </span>
                    </div>

                    <p id="pedido-error" role="alert" class="hidden font-poppins text-[13px] text-[#B23A12]
                        font-semibold mb-2"></p>

                    <button
                        type="button"
                        id="btn-enviar-pedido"
                        class="h-[52px] px-8 bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-bold
                            text-[18px] rounded-[18px] border-[2.5px] border-black shadow-[0_6px_16px_rgba(0,0,0,0.25)]
                            flex items-center justify-center transition-transform active:scale-95 cursor-pointer mt-1"
                    >
                        Enviar pedido
                    </button>

                </div>
            </div>
        `;
    }
};
