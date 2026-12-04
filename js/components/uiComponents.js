import { esc, precioCOP } from '../store.js';
import { Icons } from './icons.js';
import { retroPatternBg } from './retroPatternBg.js';

// Componentes reutilizables de la interfaz de Comiglori
/**
 * Hora corta de un pedido, como en el diseño: 3:50pm.
 * @param {string} fecha Fecha del pedido
 * @returns {string} Hora
 */
function horaCorta(fecha) {
    return new Date(fecha)
        .toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
        .replace(/\s/g, '')
        .toLowerCase();
}

export const UI = {
    // Encabezado con botón de regreso: naranja para el cliente, negro para el personal
    Header({ title, backAction, backLabel = 'Volver', variant = 'admin' }) {
        if (variant === 'client') {
            return `
                <header class="w-full bg-[#EE5622] px-4 pt-4 pb-4 flex items-center shadow-md z-20">
                    <button type="button" data-action="${backAction}" aria-label="${backLabel}" title="Volver"
                        class="w-[36px] h-[36px] rounded-full bg-black flex items-center justify-center text-white
                            active:scale-90 transition-transform cursor-pointer shadow-sm mr-3">
                        ${Icons.arrowLeft('w-5 h-5', 3)}
                    </button>
                    <h1 class="font-bagel text-white text-[28px] tracking-wide leading-none pt-0.5
                        capitalize">${esc(title)}</h1>
                </header>
            `;
        }
        return `
            <header class="w-full bg-black px-4 py-4 flex items-center z-20 lg:w-auto lg:mx-3 lg:mt-3 lg:rounded-full
                lg:px-6 lg:py-3 lg:shadow-xl">
                <button type="button" data-action="${backAction}" aria-label="${backLabel}" title="Volver"
                    class="w-[36px] h-[36px] lg:w-[64px] lg:h-[64px] lg:mr-6 lg:[&>svg]:w-11 lg:[&>svg]:h-11
                        rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors
                        mr-2 cursor-pointer active:scale-90">
                    ${Icons.arrowLeft('w-6 h-6', 2.5)}
                </button>
                <h1 class="font-bagel text-white text-[24px] tracking-wide leading-none
                    lg:text-[44px]">${esc(title)}</h1>
            </header>
        `;
    },

    // Marco de las pantallas del personal: encabezado negro y fondo de patrón
    AdminLayout({
        title,
        backAction,
        backLabel,
        content,
        outerClass = 'flex-1 overflow-y-auto',
        contentClass = 'items-stretch justify-start pt-8 pb-16'
    }) {
        return `
            <div class="w-full min-h-screen flex flex-col bg-black fondo-retro-lg select-none">
                ${title ? UI.Header({ title, backAction, backLabel }) : ''}
                ${retroPatternBg(content, outerClass, contentClass)}
            </div>
        `;
    },

    // Título de sección en cápsula negra
    SectionTitle({ text, subtitle = '' }) {
        return `
            <div class="w-fit bg-black rounded-full border-[2px] border-black px-6 py-2 lg:px-8 lg:py-3 shadow-lg">
                <h2 class="font-bagel text-white text-[20px] lg:text-[28px] tracking-wide leading-none">${text}</h2>
                ${subtitle ? `<p class="font-poppins text-[#EE5622] text-[13px] lg:text-[15px] font-medium leading-tight
                    mt-1">${subtitle}</p>` : ''}
            </div>
        `;
    },

    // Botón principal en forma de píldora
    Button({ label, variant = 'orange', size = 'lg', attrs = '', disabled = false, extraClasses = '' }) {
        const colores = {
            orange: 'bg-[#EE5622] hover:bg-[#d94716]',
            burgundy: 'bg-[#581E19] hover:bg-[#451612]',
            dark: 'bg-[#3B1513] hover:bg-[#2d100e]',
            white: 'bg-white hover:bg-[#f1f1f1] !text-black'
        };
        const tamanos = {
            lg: 'h-[54px] lg:h-[78px] rounded-full border-[2.5px] font-bagel text-[20px] lg:text-[30px] ' +
                'tracking-wide shadow-xl',
            md: 'h-[36px] lg:h-[42px] rounded-[12px] border-[2px] font-bagel text-[14px] tracking-wide ' +
                'shadow-[0_3px_6px_rgba(0,0,0,0.35)]',
            sm: 'h-[38px] lg:h-[52px] rounded-full border-[2px] font-poppins font-bold text-[11.5px] lg:text-[16px] ' +
                'tracking-tight shadow-md'
        };
        return `
            <button type="button" ${attrs} ${disabled ? 'disabled' : ''}
                class="${colores[variant]} ${tamanos[size]} text-white border-black flex items-center justify-center
                    leading-none transition-transform active:scale-95 cursor-pointer
                    ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${extraClasses}">
                ${label}
            </button>
        `;
    },

    // Campo de búsqueda del menú
    SearchBar({ id, value = '', placeholder = 'Buscar' }) {
        return `
            <label for="${id}" class="flex-1 h-[54px] bg-[#EFECE8] rounded-full border border-[#E2DDD7] px-4 flex
                items-center shadow-sm">
                <span class="mr-3 flex-shrink-0">${Icons.searchOrange('w-7 h-7')}</span>
                <input id="${id}" type="text" placeholder="${placeholder}" value="${esc(value)}"
                    aria-label="Buscar productos"
                    class="w-full bg-transparent font-bagel text-[20px] text-black placeholder-[#D6CCC2]
                        focus:outline-none tracking-wide pt-0.5" />
            </label>
        `;
    },

    // Botón de categoría con su imagen
    CategoryItem({ name, image = '', active = false, dimInactive = false }) {
        const borde = active
            ? 'shadow-brutal-sm scale-105'
            : `${dimInactive ? 'opacity-85 group-hover:opacity-100' : ''} ` +
                'group-hover:shadow-brutal-sm group-hover:scale-105';
        const icono = image
            ? `<img src="${image}" alt="" class="w-full h-full object-cover rounded-[17px]">`
            : Icons.getCategoryIcon(name, 'w-[32px] h-[32px]');
        return `
            <button type="button" data-select-category="${esc(name)}"
                class="flex flex-col items-center justify-center cursor-pointer select-none group flex-shrink-0
                    w-[74px]">
                <span class="w-[58px] h-[58px] bg-[#EE5622] rounded-[20px] border-[2.5px] border-black ${borde} flex
                    items-center justify-center overflow-hidden transition-all duration-150 active:scale-95">
                    ${icono}
                </span>
                <span class="font-poppins text-[15px] ${active ? 'font-bold' : 'font-medium'} text-black mt-2
                    text-center capitalize truncate max-w-[78px] tracking-tight">
                    ${esc(name)}
                </span>
            </button>
        `;
    },

    // Tarjeta de producto del menú
    ProductCard({ product }) {
        return `
            <button type="button" data-product-id="${product.id}"
                class="product-card w-full text-left bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-2.5 flex
                    flex-col justify-between shadow-brutal-sm cursor-pointer select-none card-press hover:bg-[#FFE7DF]
                    transition-all">
                <span class="block w-full h-[105px] sm:h-[120px] bg-white rounded-[16px] overflow-hidden flex-shrink-0
                    border border-black/10">
                    <img src="${product.image}" alt="${esc(product.title)}" class="w-full h-full
                        object-cover" loading="lazy" />
                </span>
                <span class="block px-1 pt-2.5 pb-1">
                    <span class="block font-poppins font-bold text-black text-[14.5px] leading-tight
                        truncate">${esc(product.title)}</span>
                    <span class="block font-poppins text-[#EE5622] text-[13.5px] font-bold mt-1
                        leading-none">${product.priceStr}</span>
                </span>
            </button>
        `;
    },

    // Etiqueta de adicional
    Tag({ text }) {
        return `
            <span class="inline-flex items-center justify-center h-[22px] bg-[#D8491D] text-white text-[11.5px]
                font-poppins font-bold px-3 rounded-full flex-shrink-0">${esc(text)}</span>
        `;
    },

    // Selector de cantidad de un ítem del carrito
    QuantitySelector({ itemId, qty }) {
        const circulo = 'w-[26px] h-[26px] bg-[#E85D36] text-white rounded-full flex items-center justify-center ' +
            'font-bold text-[15px] hover:brightness-105 active:scale-90 transition-all cursor-pointer';
        return `
            <div class="inline-flex items-center gap-1.5 h-[40px] bg-[#EFECE8] border border-black/25 rounded-full px-2
                py-1 select-none">
                <button type="button" data-cart-remove="${itemId}"
                    class="h-[30px] bg-[#581E19] text-white text-[12px] font-poppins font-medium px-3.5 rounded-full
                        hover:brightness-110 active:scale-95 transition-all cursor-pointer">
                    Devolver todo
                </button>
                <button type="button" data-cart-qty-dec="${itemId}" class="${circulo}"
                    aria-label="Disminuir cantidad">-</button>
                <span class="h-[28px] bg-[#E85D36] text-white text-[12px] font-poppins font-medium px-3 rounded-full
                    flex items-center justify-center">Cantidad: ${qty}</span>
                <button type="button" data-cart-qty-inc="${itemId}" class="${circulo}"
                    aria-label="Aumentar cantidad">+</button>
            </div>
        `;
    },

    // Tarjeta de un producto dentro del carrito
    CartItemCard({ item }) {
        return `
            <article data-cart-item-id="${item.id}"
                class="w-full bg-[#FCFBF9] rounded-[24px] border-[2px] border-black p-3.5 shadow-brutal-sm flex flex-col
                    gap-2.5 select-none">
                <div class="flex items-center gap-3.5">
                    <div class="w-[74px] h-[74px] rounded-[20px] overflow-hidden bg-white border border-black/10
                        flex-shrink-0 shadow-inner">
                        <img src="${item.image}" alt="${esc(item.title)}" class="w-full h-full object-cover" />
                    </div>
                    <div class="flex flex-col flex-1">
                        <h3 class="font-poppins font-bold text-black text-[16px] leading-tight
                            truncate">${esc(item.title)}</h3>
                        <span class="font-poppins text-[#EE5622] text-[13px] font-bold mt-1
                            leading-none">${item.priceStr}</span>
                    </div>
                </div>
                <div class="flex items-center gap-2 px-0.5">
                    ${item.tag ? UI.Tag({ text: item.tag }) : ''}
                    <span class="font-poppins text-[13px] text-[#8E8E8E] leading-none
                        truncate">${esc(item.details || 'Sin detalles del usuario')}</span>
                </div>
                <div class="flex justify-end pt-0.5">
                    ${UI.QuantitySelector({ itemId: item.id, qty: item.qty })}
                </div>
            </article>
        `;
    },

    // Tarjeta de perfil con avatar
    ProfileCard({ title, image, attrs = '', compact = false }) {
        const etiqueta = attrs ? 'button' : 'div';
        const medidas = compact
            ? 'w-[150px] lg:w-[250px] h-[170px] lg:h-[270px] rounded-[32px] lg:rounded-[48px]'
            : 'w-[201px] h-[182px] lg:w-[330px] lg:h-[300px] rounded-[41px] lg:rounded-[56px] cursor-pointer ' +
                'card-press hover:bg-[#FFE7DF] hover:scale-105';
        return `
            <${etiqueta} ${attrs ? `type="button" ${attrs}` : ''}
                class="${medidas} bg-[#F3DDD5] border-[2.5px] lg:border-[5px] border-black flex flex-col items-center
                    justify-center shadow-xl transition-all select-none">
                <span class="w-[72px] h-[72px] lg:w-[120px] lg:h-[120px] flex items-center justify-center
                    flex-shrink-0">
                    <img src="${image}" alt="" class="w-full h-full object-contain pointer-events-none" />
                </span>
                <span class="font-bagel text-black
                    ${compact ? 'text-[17px] lg:text-[28px]' : 'text-[22px] lg:text-[34px]'} mt-3 lg:mt-5 leading-tight
                    text-center">${title}</span>
            </${etiqueta}>
        `;
    },

    // Líneas de un pedido: producto, cantidad, opciones y nota
    LineasPedido({ lineas }) {
        return `
            <ul class="flex flex-col gap-1.5">
                ${lineas.map(l => `
                    <li class="font-poppins text-[14px] lg:text-[16px] text-black leading-snug">
                        <span class="font-bold">${l.cantidad} x ${esc(l.nombre_producto)}</span>
                        ${l.opciones ? `<span class="block text-[12.5px] text-[#555]">${esc(l.opciones)}</span>` : ''}
                        ${l.nota ? `<span class="block text-[12.5px] text-[#B23A12]">Nota: ${esc(l.nota)}</span>` : ''}
                    </li>
                `).join('')}
            </ul>
        `;
    },

    // Pedido por aceptar: foto del primer producto, datos del cliente y los botones al lado
    PendingOrderCard({ order }) {
        const [primera, ...resto] = order.lineas;
        const mas = resto.length ? ` y ${resto.length} más` : '';
        const destinos = {
            Mesa: `Mesa ${order.mesa}, sin envío`,
            Domicilio: esc(order.direccion_entrega),
            Recoger: 'Para recoger'
        };
        const lineas = order.lineas.map(l => {
            const detalle = [resto.length ? l.nombre_producto : '', l.opciones].filter(Boolean).join(', ');
            const nota = l.nota ? `<span class="block text-[#B23A12]">Nota: ${esc(l.nota)}</span>` : '';
            return `<li>${l.cantidad} x ${esc(detalle || l.nombre_producto)}${nota}</li>`;
        }).join('');
        const boton = (label, accion, variant) => UI.Button({
            label,
            variant,
            size: 'sm',
            attrs: `data-pedido-accion="${accion}" data-pedido-id="${order.id_pedido}"`,
            extraClasses: 'w-[110px] lg:w-[130px]'
        });
        return `
            <article data-sales-order-id="${order.id_pedido}"
                class="w-[300px] lg:w-[400px] bg-[#EFE9E7] rounded-[36px] border-[2.5px] border-black p-5
                    shadow-[0_8px_20px_rgba(0,0,0,0.35)] flex flex-col gap-1 flex-shrink-0 snap-start
                    font-poppins text-black text-[15px] lg:text-[18px]">
                <div class="flex items-start justify-between gap-3 mb-1">
                    <img src="${esc(primera.imagen)}" alt="" class="w-[140px] lg:w-[170px] h-[90px] lg:h-[104px]
                        object-cover rounded-[14px]" />
                    <div class="flex flex-col gap-2">
                        ${boton('Aceptar', 'aceptar', 'orange')}
                        ${boton('Rechazar', 'rechazar', 'dark')}
                    </div>
                </div>
                <div>${UI.Tag({ text: order.tipo_pedido })}</div>
                <h3 class="font-bold text-[19px] lg:text-[24px] leading-tight">
                    ${esc(primera.nombre_producto)}${mas}</h3>
                <p class="font-bold text-[#EE5622]">Pedido ${order.id_pedido}</p>
                <p>Cliente: ${esc(order.nombre_cliente)}</p>
                <p>${horaCorta(order.fecha)}</p>
                <ul>${lineas}</ul>
                <p>${destinos[order.tipo_pedido]}</p>
                <p class="font-bold">Total: ${precioCOP(order.total)}</p>
            </article>
        `;
    },

    // Tarjeta de pedido listo para Ventas: se marca como entregado
    SalesOrderCard({ order }) {
        const destino = order.tipo_pedido === 'Mesa'
            ? `Mesa ${order.mesa}`
            : order.tipo_pedido === 'Domicilio' ? `Domicilio: ${esc(order.direccion_entrega)}` : 'Para recoger';
        const hora = horaCorta(order.fecha);
        const acciones = UI.Button({
            label: 'Entregado',
            variant: 'burgundy',
            size: 'md',
            attrs: `data-pedido-accion="entregar" data-pedido-id="${order.id_pedido}"`,
            extraClasses: 'flex-1'
        });
        return `
            <article data-sales-order-id="${order.id_pedido}"
                class="w-[290px] lg:w-[360px] bg-[#EFE9E7] rounded-[28px] border-[2.5px] border-black p-4
                    shadow-[0_8px_20px_rgba(0,0,0,0.35)] flex flex-col gap-3 select-none flex-shrink-0 snap-start">
                <header class="flex items-start justify-between gap-2">
                    <div>
                        <h3 class="font-bagel text-black text-[20px] lg:text-[24px]
                            leading-tight">Pedido ${order.id_pedido}</h3>
                        <p class="font-poppins text-[14px] text-black">${esc(order.nombre_cliente)} · ${hora}</p>
                    </div>
                    ${UI.Tag({ text: 'Listo' })}
                </header>
                <p class="font-poppins font-bold text-[15px] text-[#EE5622]">${destino}</p>
                ${UI.LineasPedido({ lineas: order.lineas })}
                <p class="font-poppins font-bold text-[16px] text-black">Total: ${precioCOP(order.total)}</p>
                <div class="flex gap-2">${acciones}</div>
            </article>
        `;
    },

    // Tarjeta de la cola de cocina: foto, producto y hora; al tocarla queda como pedido actual
    KitchenCard({ order, elegido }) {
        const [primera, ...resto] = order.lineas;
        const mas = resto.length ? ` y ${resto.length} más` : '';
        const hora = horaCorta(order.fecha);
        return `
            <button type="button" data-pedido-elegir="${order.id_pedido}" aria-pressed="${elegido}"
                class="w-[220px] lg:w-[300px] bg-[#EFE9E7] rounded-[28px] border-[2.5px] border-black p-2.5 text-left
                    shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col flex-shrink-0 snap-start cursor-pointer
                    ${elegido ? 'outline outline-[6px] outline-white' : ''}">
                <img src="${esc(primera.imagen)}" alt="" class="w-full h-[130px] lg:h-[180px] object-cover
                    rounded-[20px]" />
                <span class="font-poppins font-bold text-black text-[16px] lg:text-[20px] leading-tight mt-2 px-1">
                    ${esc(primera.nombre_producto)}${mas}</span>
                <span class="font-poppins font-bold text-[#EE5622] text-[15px] lg:text-[18px] px-1">${hora}</span>
            </button>
        `;
    },

    // Tarjeta de mesa para Ventas según su estado
    MesaCard({ mesa }) {
        const colores = {
            Libre: 'bg-[#EFE9E7]',
            Solicitada: 'bg-[#FFD8C7]',
            Ocupada: 'bg-[#F3DDD5]',
            Bloqueada: 'bg-[#BDBDBD]'
        };
        const boton = (label, accion, variant = 'orange') =>
            UI.Button({
                label,
                variant,
                size: 'sm',
                attrs: `data-mesa-accion="${accion}" data-mesa-numero="${mesa.numero}"`,
                extraClasses: 'w-full'
            });
        let acciones = '';
        if (mesa.estado === 'Solicitada') {
            acciones = boton('Aprobar', 'aprobar') + boton('Rechazar', 'rechazar', 'dark');
        }
        if (mesa.estado === 'Ocupada') {
            acciones = boton('Liberar mesa', 'liberar', 'burgundy') + boton('Bloquear', 'bloquear', 'dark');
        }
        if (mesa.estado === 'Libre') acciones = boton('Bloquear', 'bloquear', 'dark');
        if (mesa.estado === 'Bloqueada') acciones = boton('Desbloquear', 'desbloquear');
        return `
            <article class="w-[150px] lg:w-[190px] ${colores[mesa.estado]} rounded-[22px] border-[2.5px] border-black
                p-3 flex flex-col gap-2 shadow-md select-none flex-shrink-0">
                <h3 class="font-bagel text-black text-[22px] leading-none">Mesa ${mesa.numero}</h3>
                <p class="font-poppins font-semibold text-[13px]
                    text-black">${mesa.estado === 'Solicitada' ? 'Quiere pedir' : mesa.estado}</p>
                ${mesa.estado === 'Ocupada' ? `<p class="font-poppins text-[12px]
                    text-black">Código: <strong>${esc(mesa.codigo_acceso)}</strong></p>` : ''}
                ${acciones}
            </article>
        `;
    },

    // Botón flotante para escanear el QR de la mesa
    BotonEscanear() {
        return `
            <button type="button" id="btn-abrir-escaner" aria-label="Escanear el QR de tu mesa"
                class="fixed bottom-[104px] right-5 z-40 w-[62px] h-[62px] rounded-full bg-black text-white
                    border-[2.5px] border-white shadow-brutal flex flex-col items-center justify-center gap-0.5
                    active:scale-90 transition-transform cursor-pointer">
                ${Icons.qr('w-7 h-7')}
                <span class="font-poppins font-bold text-[9px] leading-none">MESA</span>
            </button>
        `;
    },

    // Aviso de la mesa del cliente en el menú
    AvisoMesa({ mesa }) {
        if (!mesa) return '';
        const texto = mesa.estado === 'Aprobada'
            ? `Pedido para la mesa ${mesa.numero} · código para tus acompañantes: ` +
                `<strong>${mesa.codigoAcceso}</strong>`
            : `Mesa ${mesa.numero}: esperando que Ventas abra tu mesa`;
        return `
            <p role="status" class="w-full max-w-2xl mx-auto px-4 mb-2">
                <span class="block bg-black text-white font-poppins text-[13px] rounded-full px-4 py-2
                    text-center">${texto}</span>
            </p>
        `;
    },

    // Campo de formulario con su etiqueta y su mensaje de error; el control se arma afuera
    CampoFormulario({ id, etiqueta, control, error = '' }) {
        return `
            <div class="mb-3">
                <label for="${id}" class="block font-poppins font-bold text-[14px] text-black mb-1">
                    ${esc(etiqueta)}
                </label>
                ${control}
                ${error ? `
                    <p id="${id}-error" role="alert"
                        class="font-poppins text-[12.5px] font-semibold text-[#B91C1C] mt-1">${esc(error)}</p>
                ` : ''}
            </div>
        `;
    },

    // Tarjeta de inventario: stock con − y +, y botones para editar, inhabilitar y eliminar
    InventoryCard({ product, deleteMode = false, stockCritico }) {
        const critico = (product.stock ?? 0) <= stockCritico;
        const inactivo = product.activo === false;
        const mas = 'w-[22px] h-[22px] rounded-full bg-[#EE5622] border border-white text-white text-[13px] ' +
            'font-bold leading-none flex items-center justify-center active:scale-90';
        const accion = 'h-[26px] px-2.5 rounded-full border-[1.5px] border-black font-poppins font-bold ' +
            'text-[11.5px] leading-none cursor-pointer active:scale-95 transition-transform';
        return `
            <article data-inventory-prod-id="${esc(product.id)}"
                class="w-full max-w-[200px] lg:max-w-[240px] bg-[#EFE9E7] rounded-[18px] border-[2.5px] border-black
                    overflow-hidden shadow-md relative flex flex-col select-none ${inactivo ? 'opacity-60' : ''}">
                <div class="w-full h-[100px] lg:h-[130px] bg-white border-b border-black/10 overflow-hidden
                    flex-shrink-0">
                    <img src="${esc(product.image)}" alt="${esc(product.title)}" class="w-full h-full object-cover" />
                </div>
                <div class="p-2.5 flex flex-col justify-between flex-1 relative">
                    <h3 class="text-[14px] lg:text-[16px] font-bold font-poppins text-black truncate
                        leading-snug">${esc(product.title)}</h3>
                    ${inactivo ? `
                        <p class="text-[11.5px] font-poppins font-bold text-[#541B17] leading-none">Inhabilitado</p>
                    ` : ''}
                    <p class="text-[12.5px] lg:text-[14px] font-bold font-poppins text-[#EE5622] mt-0.5
                        leading-none">${esc(product.priceStr)}</p>
                    <div class="mt-2 self-start inline-flex items-center gap-1.5 rounded-full border-[1.5px]
                        border-white px-1 py-0.5 ${critico ? 'bg-[#DC2626]' : 'bg-black'}"
                            title="${critico ? 'Stock crítico' : 'Existencias'}">
                        <button type="button" data-stock-id="${esc(product.id)}" data-stock-delta="-1"
                            class="${mas}" aria-label="Restar una unidad">−</button>
                        <span class="font-poppins font-semibold text-white text-[11.5px]
                            whitespace-nowrap">Stock: ${product.stock ?? 0}</span>
                        <button type="button" data-stock-id="${esc(product.id)}" data-stock-delta="1"
                            class="${mas}" aria-label="Sumar una unidad">+</button>
                    </div>
                    <div class="mt-2 flex flex-wrap gap-1.5">
                        <button type="button" data-edit-product-id="${esc(product.id)}"
                            class="${accion} bg-white text-black">Editar</button>
                        <button type="button" data-toggle-product-id="${esc(product.id)}"
                            data-activar="${inactivo}" class="${accion} bg-white text-black">
                            ${inactivo ? 'Habilitar' : 'Inhabilitar'}
                        </button>
                        ${deleteMode ? `
                            <button type="button" data-delete-product-id="${esc(product.id)}"
                                class="${accion} bg-[#581E19] text-white">Eliminar</button>
                        ` : ''}
                    </div>
                </div>
            </article>
        `;
    },

    // Menú desplegable para elegir una opción
    Dropdown({ id, options, selected, open = false, optionAttr }) {
        return `
            <div class="relative">
                <button type="button" id="${id}" aria-expanded="${open}"
                    class="w-[220px] h-[44px] bg-white rounded-full border-[2px] border-black px-2 flex items-center
                        justify-between shadow-md cursor-pointer select-none transition-transform active:scale-95">
                    <span class="flex-1 h-[32px] bg-[#581E19] hover:bg-[#451612] rounded-full flex items-center
                        justify-center px-4 transition-colors font-poppins font-bold text-white text-[13px]
                            leading-none">${selected}</span>
                    <span class="text-black ml-2 mr-1 transition-transform
                        ${open ? 'rotate-180' : ''}">${Icons.chevronDown('w-5 h-5')}</span>
                </button>
                ${open ? `
                    <div class="absolute top-[48px] left-0 w-[220px] bg-white rounded-[18px] border-[2px] border-black
                        shadow-xl py-1 z-30 overflow-hidden">
                        ${options.map(opt => `
                            <button type="button" ${optionAttr}="${opt}"
                                class="w-full px-4 py-2 text-left font-poppins text-[13px] font-bold transition-colors
                                    cursor-pointer flex items-center justify-between
                                    ${selected === opt ? 'bg-[#581E19] text-white' : 'text-black hover:bg-black/5'}">
                                <span>${opt}</span>
                                ${selected === opt ? Icons.check('w-3.5 h-3.5') : ''}
                            </button>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    },

    // Casilla de verificación personalizada
    Checkbox({ checked = false, label = '', extraAttributes = '' }) {
        return `
            <button type="button" ${extraAttributes} role="checkbox" aria-checked="${checked}"
                data-checked="${checked}" class="custom-checkbox-wrapper inline-flex items-center gap-2.5 text-left
                    cursor-pointer select-none group">
                <span class="check-icon-container block transition-transform duration-150 group-active:scale-90
                    flex-shrink-0">
                    ${checked
                        ? Icons.checkboxChecked('w-[26px] h-[26px]')
                        : Icons.checkboxUnchecked('w-[26px] h-[26px]')}
                </span>
                ${label ? `<span class="font-poppins text-[15px] font-medium text-black
                    leading-snug">${label}</span>` : ''}
            </button>
        `;
    }
};
