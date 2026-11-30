import { Store, esc } from '../store.js';
import { Icons } from './icons.js';
import { UI } from './uiComponents.js';

// Renderizador de ventanas modales y diálogos flotantes
export function renderModals() {
    if (!Store.activeModal) return '';

    // Marco común de los avisos de mesa y pedido
    const ventana = (contenido) => `
        <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4
            select-none" role="dialog" aria-modal="true">
            <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                aria-label="Cerrar" data-modal-close="true"></button>
            <div class="relative w-full max-w-[360px] bg-[#F7F7F7] rounded-[32px] border-[2.5px] border-black p-6
                shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col gap-4 z-10">
                ${contenido}
            </div>
        </div>
    `;
    const titulo = (texto) => `
        <h2 class="font-poppins font-extrabold text-black text-[24px] tracking-tight leading-tight">${texto}</h2>
        <div class="w-[150px] h-[5px] bg-[#EE5622] rounded-full -mt-2"></div>
    `;
    const parrafo = (texto) => `<p class="font-poppins text-[15px] text-black leading-snug">${texto}</p>`;

    // Para pedir hace falta una mesa abierta o una cuenta de cliente
    if (Store.activeModal === 'pedir_requisito') {
        return ventana(`
            ${titulo('¿Cómo quieres pedir?')}
            ${parrafo('Puedes ver el menú sin registrarte. Para enviar el pedido elige una opción:')}
            ${UI.Button({
                label: 'Estoy en el restaurante: escanear mi mesa',
                size: 'sm',
                attrs: 'data-abrir-escaner="true"',
                extraClasses: 'w-full px-4 py-3 h-auto'
            })}
            ${UI.Button({
                label: 'Pedir a domicilio o para recoger',
                variant: 'burgundy',
                size: 'sm',
                attrs: 'data-nav="cliente_auth"',
                extraClasses: 'w-full px-4 py-3 h-auto'
            })}
        `);
    }

    // Cámara para leer el QR de la mesa
    if (Store.activeModal === 'escanear_qr') {
        return ventana(`
            ${titulo('Escanea el QR de tu mesa')}
            <div id="lector-qr" class="w-full aspect-square bg-black rounded-[20px] overflow-hidden"></div>
            <p id="escaner-error" role="alert" class="hidden font-poppins text-[13px] text-[#B23A12] font-semibold"></p>
            ${UI.Button({
                label: 'Cancelar',
                variant: 'dark',
                size: 'sm',
                attrs: 'data-cerrar-escaner="true"',
                extraClasses: 'w-full'
            })}
        `);
    }

    // Estado de la mesa del cliente después de escanear
    if (Store.activeModal === 'mesa_estado' && Store.mesa) {
        const m = Store.mesa;
        const campoCodigo = `
            <form class="flex gap-2" onsubmit="return false">
                <label for="input-codigo-mesa" class="sr-only">Código de 4 dígitos</label>
                <input id="input-codigo-mesa" type="text" inputmode="numeric" maxlength="4" placeholder="0000"
                    class="flex-1 h-[50px] bg-white rounded-[16px] border-[2.5px] border-black px-4 font-bagel
                        text-[24px] tracking-[0.4em] text-center focus:outline-none focus:border-[#EE5622]" />
                ${UI.Button({ label: 'Unirme', size: 'sm', attrs: 'id="btn-unirse-mesa"', extraClasses: 'px-5' })}
            </form>
            <p id="mesa-error" role="alert" class="hidden font-poppins text-[13px] text-[#B23A12] font-semibold"></p>
        `;
        const estados = {
            Pendiente: `
                ${titulo(`Mesa ${m.numero}`)}
                ${parrafo(
                    'Le avisamos a Ventas que llegaste. En cuanto abran tu mesa podrás pedir. ' +
                    'Mientras tanto puedes mirar el menú.'
                )}
                <p class="font-poppins font-bold text-[14px] text-[#EE5622]
                    animate-pulse" role="status">Esperando aprobación...</p>
                ${UI.Button({
                    label: 'Ver el menú mientras espero',
                    size: 'sm',
                    attrs: 'data-modal-close="true"',
                    extraClasses: 'w-full'
                })}
            `,
            Aprobada: `
                ${titulo(`Mesa ${m.numero} abierta`)}
                ${parrafo(
                    'Ya puedes pedir desde tu celular. Si tus acompañantes también quieren pedir, ' +
                    'compárteles este código:'
                )}
                <p class="font-bagel text-[40px] text-center tracking-[0.3em] text-black">${m.codigoAcceso}</p>
                ${UI.Button({
                    label: 'Ver el menú',
                    size: 'sm',
                    attrs: 'data-modal-close="true"',
                    extraClasses: 'w-full'
                })}
            `,
            Unirse: `
                ${titulo(`Mesa ${m.numero}`)}
                ${parrafo(esc(
                    m.mensaje || 'Esta mesa ya está abierta. ' +
                        'Escribe el código de 4 dígitos que tiene tu acompañante.'
                ))}
                ${campoCodigo}
            `,
            Cerrada: `
                ${titulo('Tu mesa se cerró')}
                ${parrafo(esc(
                    m.mensaje || 'La atención de esta mesa terminó. ' +
                        'Si sigues en el restaurante, escanea de nuevo el QR.'
                ))}
                ${UI.Button({
                    label: 'Entendido',
                    size: 'sm',
                    attrs: 'data-olvidar-mesa="true"',
                    extraClasses: 'w-full'
                })}
            `
        };
        return ventana(estados[m.estado] || estados.Cerrada);
    }

    // Modal 1: personalización de producto
    if (Store.activeModal === 'product_options') {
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
        const chip = (activo) => 'h-[34px] px-4 rounded-full border-[2px] border-black font-poppins font-semibold ' +
            'text-[13px] cursor-pointer transition-all active:scale-95 ' +
            (activo ? 'bg-[#EE5622] text-white' : 'bg-white text-black');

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
                        ${etiquetas.map(t => `<span class="inline-flex items-center h-[22px] bg-[#EE5622] text-white
                            text-[11.5px] font-poppins font-semibold px-2.5 rounded-full">${t}</span>`).join('')}
                        <span class="inline-flex items-center h-[22px] bg-[#EE5622] text-white text-[11.5px]
                            font-poppins font-semibold px-2.5 rounded-full">x${state.quantity}</span>
                    </div>

                    ${p.tipo === 'arepa' ? `
                        <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Tipo de arepa</h3>
                        <div class="flex gap-2 mb-3">
                            ${Store.TIPOS_AREPA.map(t => `<button type="button" data-set-option="tipo"
                                data-value="${t.nombre}" class="${chip(state.tipo === t.nombre)}">${t.nombre}${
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
                    ` : ''}

                    ${p.tipo === 'bebida' ? `
                        <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Tamaño</h3>
                        <div class="flex flex-wrap gap-2 mb-3">
                            ${Store.TAMANOS.map(t => `<button type="button" data-set-option="tamano"
                                data-value="${t.nombre}"
                                class="${chip(state.tamano === t.nombre)}">${t.nombre}</button>`).join('')}
                        </div>
                    ` : ''}

                    <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">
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
                            Cantidad: ${state.quantity}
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
                    </div>

                    <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">
                        Detalles
                    </h3>

                    <input
                        id="modal-kitchen-note"
                        type="text"
                        value="${esc(state.note || '')}"
                        placeholder="Mensaje para cocina"
                        class="w-full h-[44px] bg-white border-[1.5px] border-black rounded-full px-4 font-poppins
                            text-[14px] text-black placeholder-[#9E9E9E] outline-none shadow-sm focus:border-[#EE5622]
                            mb-4"
                    />

                    <div class="w-full bg-[#1A1A1A] text-white rounded-[24px] p-3.5 pl-5 pr-3 flex items-center
                        justify-between shadow-xl select-none">
                        <div class="flex flex-col">
                            <span class="font-poppins text-[12px] text-[#A0A0A0] block leading-tight">total:</span>
                            <span class="font-poppins font-bold text-[18px] text-white block leading-tight mt-0.5">
                                ${totalFormatted}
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
                    </div>

                </div>
            </div>
        `;
    }

    // Modal 2: pregunta de domicilio
    if (Store.activeModal === 'delivery_question') {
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
    }

    // Modal 3: ingreso de dirección de domicilio
    if (Store.activeModal === 'delivery_address') {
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
    }

    // Modal 4: factura y resumen del pedido
    if (Store.activeModal === 'order_invoice') {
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

                    ${enMesa ? `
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
                    `}

                    <div class="w-full space-y-3 mb-2">
                        ${Store.cartItems.map(item => `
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
                        `).join('')}

                        ${conEnvio ? `
                            <div class="flex flex-col w-full select-none pt-1">
                                <div class="flex items-center justify-between font-poppins text-[15px] sm:text-[16px]
                                    text-black font-medium leading-tight">
                                    <span class="truncate pr-2">Envío: &nbsp; <span class="font-normal text-[14px]
                                        text-gray-700">${esc(Store.deliveryAddress)}</span></span>
                                    <span class="font-normal flex-shrink-0">2,000</span>
                                </div>
                                <div class="h-[4.5px] w-[70%] max-w-[220px] bg-[#9CA3AF] rounded-full mt-1 mb-1"></div>
                            </div>
                        ` : ''}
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

    // Modal 5: agregar nuevo producto al inventario
    if (Store.activeModal === 'new_product') {
        const f = Store.newProductForm || {
            category: 'Arepas',
            name: '',
            price: '',
            image: './assets/img_arepa_queso.jpg',
            iconLabel: 'Icono',
            addons: [],
            includeDropdown: false,
            showCategoryDropdown: false,
            showIconPicker: false
        };
        const currentCategory = f.category || (Store.categories[0] || 'Arepas');

        return `
            <div id="modal-new-product-overlay" class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center
                p-4 select-none">
                <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                    aria-label="Cerrar" data-modal-close="true"></button>

                <div class="relative w-full max-w-[340px] sm:max-w-[360px] bg-[#EFE9E7] rounded-[36px] border-[2.5px]
                    border-black p-6 pt-6 pb-6 shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col z-10 max-h-[92vh]
                    overflow-y-auto no-scrollbar animate-fade-in">
          
                    <h2 class="font-poppins font-extrabold text-[#EE5622] text-[28px] sm:text-[30px] tracking-tight
                        leading-none mb-4">
                        Nuevo producto
                    </h2>

                    <div class="w-full mb-3.5">
                        <h3 class="font-poppins font-bold text-[16px] text-black mb-2">
                            Categoría
                        </h3>

                        <div class="flex items-center gap-2 mb-2">
                            <button
                                type="button"
                                id="btn-cat-add"
                                class="w-[36px] h-[36px] bg-[#EE5622] hover:bg-[#d94716] text-white rounded-[11px]
                                    border-[2px] border-black flex items-center justify-center font-bold text-[22px]
                                    leading-none shadow-sm cursor-pointer active:scale-95 transition-transform"
                                title="Agregar nueva categoría"
                            >
                                +
                            </button>

                            <button
                                type="button"
                                id="btn-cat-delete"
                                class="w-[36px] h-[36px] bg-[#541B17] hover:bg-[#3d1310] text-white rounded-[11px]
                                    border-[2px] border-black flex items-center justify-center font-bold text-[22px]
                                    leading-none shadow-sm cursor-pointer active:scale-95 transition-transform"
                                title="Eliminar categoría actual"
                            >
                                -
                            </button>

                            <button
                                type="button"
                                id="btn-cat-edit"
                                class="w-[36px] h-[36px] bg-[#E87A54] hover:bg-[#d46742] text-white rounded-[11px]
                                    border-[2px] border-black flex items-center justify-center shadow-sm cursor-pointer
                                    active:scale-95 transition-transform"
                                title="Renombrar categoría actual"
                            >
                                ${Icons.pencil('w-4 h-4 text-white')}
                            </button>
                        </div>

                        <div class="relative w-full">
                            <button
                                type="button"
                                id="btn-toggle-cat-dropdown"
                                class="w-full h-[48px] bg-white border-[2px] border-black rounded-full p-1.5 flex
                                    items-center justify-between text-left shadow-sm cursor-pointer select-none"
                            >
                                <span class="bg-[#541B17] text-white font-poppins font-bold text-[14.5px] px-5 py-1.5
                                    rounded-full flex items-center shadow-sm">
                                    ${esc(currentCategory)}
                                </span>

                                <span class="w-[30px] h-[30px] bg-[#541B17] text-white rounded-full flex items-center
                                    justify-center mr-0.5">
                                    ${Icons.triangleDown('w-3 h-3 text-white fill-white')}
                                </span>
                            </button>

                            ${f.showCategoryDropdown ? `
                                <div class="absolute top-[54px] left-0 right-0 bg-white border-[2px] border-black
                                    rounded-[20px] p-2 shadow-2xl z-30 space-y-1 animate-fade-in">
                                    ${Store.categories.map(cat => `
                                        <button
                                            type="button"
                                            data-select-new-cat="${esc(cat)}"
                                            class="w-full px-4 py-2 rounded-[14px] font-poppins font-bold text-[13.5px]
                                                text-left cursor-pointer flex items-center justify-between
                                                transition-colors ${
                                                cat.toLowerCase() === currentCategory.toLowerCase()
                                                    ? 'bg-[#541B17] text-white'
                                                    : 'text-black hover:bg-[#FCE5DC]'
                                            }"
                                        >
                                            <span>${esc(cat)}</span>
                                            ${
                                                cat.toLowerCase() === currentCategory.toLowerCase()
                                                    ? Icons.check('w-4 h-4')
                                                    : ''
                                            }
                                        </button>
                                    `).join('')}
                                </div>
                            ` : ''}
                        </div>
                    </div>

                    <div class="w-full mb-3.5">
                        <h3 class="font-poppins font-bold text-[16px] text-black mb-2">
                            INFO
                        </h3>

                        <div class="flex items-center gap-3 w-full">
                            <button
                                type="button"
                                id="btn-select-prod-icon"
                                class="w-[84px] h-[84px] bg-[#FCE5DC] border-[2px] border-black rounded-[22px] flex
                                    flex-col items-center justify-center cursor-pointer shadow-sm relative group
                                    active:scale-95 transition-all flex-shrink-0 overflow-hidden"
                                title="Cambiar imagen o ícono"
                            >
                                ${f.image && f.image !== './assets/img_arepa_queso.jpg' ? `
                                    <img src="${f.image}" alt="Icono" class="w-10 h-10 object-cover rounded-full border
                                        border-black/20" />
                                ` : `
                                    ${Icons.foodOutline('w-8 h-8 text-[#541B17]')}
                                `}
                                <span class="font-poppins font-bold text-[12px] text-black leading-none mt-1">
                                    ${f.iconLabel || 'Icono'}
                                </span>
                            </button>

                            <div class="flex-1 flex flex-col space-y-2">
                                <input
                                    id="input-new-prod-name"
                                    type="text"
                                    placeholder="Ingrese nombre"
                                    value="${esc(f.name || '')}"
                                    class="w-full h-[38px] bg-white border-[2px] border-black rounded-full px-4
                                        font-poppins text-[13px] text-black placeholder:text-[#9E9E9E]
                                        placeholder:font-normal focus:outline-none shadow-sm"
                                />

                                <input
                                    id="input-new-prod-price"
                                    type="text"
                                    placeholder="0000-COP"
                                    value="${esc(f.price || '')}"
                                    class="w-full h-[38px] bg-white border-[2px] border-black rounded-full px-4
                                        font-poppins text-[13px] text-black placeholder:text-[#9E9E9E]
                                        placeholder:font-normal focus:outline-none shadow-sm"
                                />
                            </div>
                        </div>

                        ${f.showIconPicker ? `
                            <div class="w-full bg-white border-[2px] border-black rounded-[20px] p-3 mt-2 shadow-xl z-20
                                space-y-2 animate-fade-in">
                                <p class="font-poppins font-bold text-xs text-black mb-1">Selecciona una imagen:</p>
                                <div class="grid grid-cols-4 gap-2">
                                    <button type="button" data-pick-icon="./assets/img_arepa_queso.jpg"
                                        data-icon-label="Arepa" class="w-full cursor-pointer
                                        p-1 rounded-[10px] border hover:border-black flex flex-col items-center">
                                        <img src="./assets/img_arepa_queso.jpg" alt="Ícono arepa" class="w-9 h-9
                                            object-cover rounded-[8px]" />
                                        <span class="text-[10px] font-poppins mt-0.5">Arepa</span>
                                    </button>
                                    <button type="button" data-pick-icon="./assets/img_cafe.jpg"
                                        data-icon-label="Café" class="w-full cursor-pointer
                                        p-1 rounded-[10px] border hover:border-black flex flex-col items-center">
                                        <img src="./assets/img_cafe.jpg" alt="Ícono café" class="w-9 h-9 object-cover
                                            rounded-[8px]" />
                                        <span class="text-[10px] font-poppins mt-0.5">Café</span>
                                    </button>
                                    <button type="button" data-pick-icon="./assets/img_empanada.jpg"
                                        data-icon-label="Empanada" class="w-full cursor-pointer
                                        p-1 rounded-[10px] border hover:border-black flex flex-col items-center">
                                        <img src="./assets/img_empanada.jpg" alt="Ícono empanada" class="w-9 h-9
                                            object-cover rounded-[8px]" />
                                        <span class="text-[10px] font-poppins mt-0.5">Empanada</span>
                                    </button>
                                    <button type="button" data-pick-icon="./assets/img_bebida.jpg"
                                        data-icon-label="Bebida" class="w-full cursor-pointer
                                        p-1 rounded-[10px] border hover:border-black flex flex-col items-center">
                                        <img src="./assets/img_bebida.jpg" alt="Ícono bebida" class="w-9 h-9
                                            object-cover rounded-[8px]" />
                                        <span class="text-[10px] font-poppins mt-0.5">Bebida</span>
                                    </button>
                                </div>
                            </div>
                        ` : ''}
                    </div>

                    <div class="w-full mb-3.5">
                        <h3 class="font-poppins font-bold text-[16px] text-black mb-2">
                            Añadidos (Checklist)
                        </h3>

                        <button
                            type="button"
                            id="btn-add-checklist-item"
                            class="h-[36px] px-4 bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-bold
                                text-[13px] rounded-full border-[2px] border-black shadow-sm flex items-center
                                justify-center cursor-pointer active:scale-95 transition-transform self-start"
                        >
                            + Agregar Adicional
                        </button>

                        ${(f.addons && f.addons.length > 0) ? `
                            <div class="flex flex-wrap gap-1.5 mt-2.5">
                                ${f.addons.map((add, idx) => `
                                    <span class="inline-flex items-center gap-1.5 bg-[#FCE5DC] border-[1.5px]
                                        border-black rounded-full px-3 py-0.5 font-poppins text-xs font-semibold
                                        text-black">
                                        ${esc(add)}
                                        <button type="button" data-remove-addon-idx="${idx}" class="text-[#541B17]
                                            font-bold hover:text-red-600 cursor-pointer">×</button>
                                    </span>
                                `).join('')}
                            </div>
                        ` : ''}

                        <label class="flex items-center gap-2.5 cursor-pointer mt-3 select-none">
                            <input
                                type="checkbox"
                                id="chk-new-prod-dropdown"
                                ${f.includeDropdown ? 'checked' : ''}
                                class="w-4 h-4 rounded-[4px] border-[1.5px] border-black accent-[#EE5622]
                                    cursor-pointer"
                            />
                            <span class="font-poppins font-semibold text-[13.5px] text-black leading-tight">
                                Incluir menú desplegable (ej. Tamaños)
                            </span>
                        </label>
                    </div>

                    <button
                        type="button"
                        id="btn-save-new-product"
                        class="w-full h-[52px] bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-extrabold
                            text-[18px] rounded-full border-[2.5px] border-black shadow-[0_4px_14px_rgba(0,0,0,0.2)]
                            flex items-center justify-center cursor-pointer active:scale-98 transition-transform mt-3"
                    >
                        Agregar producto
                    </button>

                </div>
            </div>
        `;
    }

    return '';
}
