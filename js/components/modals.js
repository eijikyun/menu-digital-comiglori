import { Store, esc } from '../store.js';
import { Icons } from './icons.js';
import { UI } from './uiComponents.js';

// Imagen transparente para la vista previa mientras no se elige ninguna foto
const IMAGEN_VACIA = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

/**
 * Marco común de los avisos de mesa y pedido.
 * @param {string} contenido HTML de adentro
 * @returns {string} HTML
 */
function ventanaDeAviso(contenido) {
    return `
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
}

/**
 * Título con su línea naranja.
 * @param {string} texto Título
 * @returns {string} HTML
 */
function tituloDeAviso(texto) {
    return `
        <h2 class="font-poppins font-extrabold text-black text-[24px] tracking-tight leading-tight">${texto}</h2>
        <div class="w-[150px] h-[5px] bg-[#EE5622] rounded-full -mt-2"></div>
    `;
}

/**
 * Párrafo de un aviso.
 * @param {string} texto Contenido
 * @returns {string} HTML
 */
function parrafoDeAviso(texto) {
    return `<p class="font-poppins text-[15px] text-black leading-snug">${texto}</p>`;
}

/**
 * Campo para unirse a la mesa con el código de 4 dígitos.
 * @returns {string} HTML
 */
function campoDeCodigoDeMesa() {
    return `
            <form class="flex gap-2" onsubmit="return false">
                <label for="input-codigo-mesa" class="sr-only">Código de 4 dígitos</label>
                <input id="input-codigo-mesa" type="text" inputmode="numeric" maxlength="4" placeholder="0000"
                    class="flex-1 h-[50px] bg-white rounded-[16px] border-[2.5px] border-black px-4 font-bagel
                        text-[24px] tracking-[0.4em] text-center focus:outline-none focus:border-[#EE5622]" />
                ${UI.Button({ label: 'Unirme', size: 'sm', attrs: 'id="btn-unirse-mesa"', extraClasses: 'px-5' })}
            </form>
            <p id="mesa-error" role="alert" class="hidden font-poppins text-[13px] text-[#B23A12] font-semibold"></p>
        `;
}

// Contenido de la ventana según el estado de la mesa; cada función recibe la mesa del cliente
const VISTAS_DE_MESA = {
    Pendiente(m) {
        return `
                ${tituloDeAviso(`Mesa ${m.numero}`)}
                ${parrafoDeAviso(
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
            `;
    },
    Aprobada(m) {
        return `
                ${tituloDeAviso(`Mesa ${m.numero} abierta`)}
                ${parrafoDeAviso(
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
            `;
    },
    Unirse(m) {
        return `
                ${tituloDeAviso(`Mesa ${m.numero}`)}
                ${parrafoDeAviso(esc(
                    m.mensaje || 'Esta mesa ya está abierta. ' +
                        'Escribe el código de 4 dígitos que tiene tu acompañante.'
                ))}
                ${campoDeCodigoDeMesa()}
            `;
    },
    Cerrada(m) {
        return `
                ${tituloDeAviso('Tu mesa se cerró')}
                ${parrafoDeAviso(esc(
                    m.mensaje || 'La atención de esta mesa terminó. ' +
                        'Si sigues en el restaurante, escanea de nuevo el QR.'
                ))}
                ${UI.Button({
                    label: 'Entendido',
                    size: 'sm',
                    attrs: 'data-olvidar-mesa="true"',
                    extraClasses: 'w-full'
                })}
            `;
    }
};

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

// Estilo de los campos de una línea del formulario de producto
const CLASE_DE_ENTRADA = 'w-full h-[42px] bg-white border-[2px] border-black rounded-full px-4 font-poppins ' +
    'text-[14px] text-black placeholder:text-[#9E9E9E] focus:outline-none shadow-sm';

/**
 * Atributos de accesibilidad de un campo rechazado.
 * @param {object} errores Un mensaje por campo
 * @param {string} campo Nombre del campo
 * @returns {string} Atributos, o vacío
 */
function atributosDeError(errores, campo) {
    return errores[campo]
        ? `aria-invalid="true" aria-describedby="pf-${campo}-error"`
        : '';
}

/**
 * Opciones de un select con la actual marcada.
 * @param {Array} lista Pares de valor y texto
 * @param {*} actual Valor elegido
 * @returns {string} HTML
 */
function opcionesDeLista(lista, actual) {
    return lista.map(([valor, texto]) => `
            <option value="${esc(valor)}" ${String(valor) === String(actual) ? 'selected' : ''}>${esc(texto)}</option>
        `).join('');
}

/**
 * Nombre del archivo sin carpeta ni extensión.
 * @param {string} ruta Ruta de la imagen
 * @returns {string} Nombre de la imagen
 */
function nombreDeImagen(ruta) {
    return ruta.split('/').pop().replace(/\.(jpg|png)$/i, '');
}

/**
 * Nombre, descripción, categoría y subcategoría.
 * @param {object} v Valores escritos
 * @param {object} errores Un mensaje por campo
 * @param {object[]} categorias Categorías
 * @returns {string} HTML
 */
function camposDeDescripcion(v, errores, categorias) {
    return `${UI.CampoFormulario({
                        id: 'pf-nombre', etiqueta: 'Nombre', error: errores.nombre,
                        control: `<input id="pf-nombre" name="nombre" type="text" maxlength="100"
                            value="${esc(v.nombre)}" class="${CLASE_DE_ENTRADA}" ${
                                atributosDeError(errores, 'nombre')} />`
                    })}

                    ${UI.CampoFormulario({
                        id: 'pf-descripcion', etiqueta: 'Descripción', error: errores.descripcion,
                        control: `<textarea id="pf-descripcion" name="descripcion" rows="2" maxlength="255"
                            class="w-full bg-white border-[2px] border-black rounded-[18px] px-4 py-2 font-poppins
                            text-[14px] text-black focus:outline-none shadow-sm"
                            ${atributosDeError(errores, 'descripcion')}>${esc(v.descripcion)}</textarea>`
                    })}

                    ${UI.CampoFormulario({
                        id: 'pf-idCategoria', etiqueta: 'Categoría', error: errores.idCategoria,
                        control: `<select id="pf-idCategoria" name="idCategoria" class="${CLASE_DE_ENTRADA}"
                            ${atributosDeError(errores, 'idCategoria')}>
                            <option value="">Elige una categoría</option>
                            ${opcionesDeLista(categorias.map(c => [c.id, c.nombre]), v.idCategoria)}
                        </select>`
                    })}

                    ${UI.CampoFormulario({
                        id: 'pf-subcategoria', etiqueta: 'Subcategoría', error: errores.subcategoria,
                        control: `<input id="pf-subcategoria" name="subcategoria" type="text" maxlength="50"
                            value="${esc(v.subcategoria)}" class="${CLASE_DE_ENTRADA}" ${
                                atributosDeError(errores, 'subcategoria')} />`
                    })}`;
}

/**
 * Tipo, precio y stock.
 * @param {object} v Valores escritos
 * @param {object} errores Un mensaje por campo
 * @param {number|null} id Producto que se edita
 * @returns {string} HTML
 */
function camposDeVenta(v, errores, id) {
    return `${UI.CampoFormulario({
                        id: 'pf-tipo', etiqueta: 'Tipo', error: errores.tipo,
                        control: `<select id="pf-tipo" name="tipo" class="${CLASE_DE_ENTRADA}" ${
                                atributosDeError(errores, 'tipo')}>
                            ${opcionesDeLista(['Arepa', 'Bebida', 'Simple'].map(t => [t, t]), v.tipo)}
                        </select>`
                    })}

                    ${UI.CampoFormulario({
                        id: 'pf-precio', etiqueta: 'Precio en pesos', error: errores.precio,
                        control: `<input id="pf-precio" name="precio" type="text" inputmode="numeric"
                            placeholder="5000" value="${esc(v.precio)}" class="${CLASE_DE_ENTRADA}" ${
                                atributosDeError(errores, 'precio')} />`
                    })}

                    ${UI.CampoFormulario({
                        id: 'pf-stock', etiqueta: id ? 'Stock' : 'Stock inicial', error: errores.stock,
                        control: `<input id="pf-stock" name="stock" type="text" inputmode="numeric"
                            value="${esc(v.stock)}" class="${CLASE_DE_ENTRADA}" ${
                                atributosDeError(errores, 'stock')} />`
                    })}`;
}

/**
 * Selector de la imagen con su vista previa.
 * @param {object} v Valores escritos
 * @param {object} errores Un mensaje por campo
 * @param {string[]} imagenes Rutas
 * @returns {string} HTML
 */
function campoDeImagen(v, errores, imagenes) {
    return `${UI.CampoFormulario({
                        id: 'pf-imagen', etiqueta: 'Imagen', error: errores.imagen,
                        control: `
                            <div class="flex items-center gap-3">
                                <img id="pf-vista" src="${esc(v.imagen) || IMAGEN_VACIA}"
                                    alt="Vista previa de la imagen"
                                    class="w-[56px] h-[56px] object-cover rounded-[14px] border-[2px] border-black
                                        bg-white flex-shrink-0" />
                                <select id="pf-imagen" name="imagen" class="${CLASE_DE_ENTRADA}" ${
                                atributosDeError(errores, 'imagen')}>
                                    <option value="">Elige una imagen</option>
                                    ${opcionesDeLista(imagenes.map(r => [r, nombreDeImagen(r)]), v.imagen)}
                                </select>
                            </div>`
                    })}`;
}

/**
 * Botones de guardar y cancelar.
 * @param {number|null} id Producto que se edita
 * @param {boolean} enviando Si ya se envió
 * @returns {string} HTML
 */
function botonesDelFormulario(id, enviando) {
    return `<div class="flex gap-3 mt-2">
                        <button type="submit" ${enviando ? 'disabled' : ''}
                            class="flex-1 h-[48px] bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins
                                font-extrabold text-[16px] rounded-full border-[2.5px] border-black cursor-pointer
                                active:scale-95 transition-transform disabled:opacity-60">
                            ${enviando ? 'Guardando' : (id ? 'Guardar cambios' : 'Crear producto')}
                        </button>
                        <button type="button" data-modal-close="true"
                            class="h-[48px] px-5 bg-white text-black font-poppins font-bold text-[15px] rounded-full
                                border-[2.5px] border-black cursor-pointer active:scale-95 transition-transform">
                            Cancelar
                        </button>
                    </div>`;
}

// Una función por modal; la clave es el nombre que se guarda en Store.activeModal
const MODALES = {
    /**
     * Para pedir hace falta una mesa abierta o una cuenta de cliente.
     * @returns {string} HTML
     */
    pedir_requisito() {
        return ventanaDeAviso(`
            ${tituloDeAviso('¿Cómo quieres pedir?')}
            ${parrafoDeAviso('Puedes ver el menú sin registrarte. Para enviar el pedido elige una opción:')}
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
    },

    /**
     * Cámara para leer el QR de la mesa.
     * @returns {string} HTML
     */
    escanear_qr() {
        return ventanaDeAviso(`
            ${tituloDeAviso('Escanea el QR de tu mesa')}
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
    },

    /**
     * Estado de la mesa del cliente después de escanear.
     * @returns {string} HTML
     */
    mesa_estado() {
        const m = Store.mesa;
        if (!m) return '';
        const vista = Object.hasOwn(VISTAS_DE_MESA, m.estado) ? m.estado : 'Cerrada';
        return ventanaDeAviso(VISTAS_DE_MESA[vista](m));
    },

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
    },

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
    },

    /**
     * Modal 5: formulario para crear o editar un producto, con la validación final en el servidor.
     * @returns {string} HTML
     */
    product_form() {
        const { id, valores: v, errores, enviando } = Store.productoForm;
        const { categorias, imagenes } = Store.inventario;

        return `
            <div id="modal-product-form-overlay" class="fixed inset-0 bg-black/60 z-50 flex items-center
                justify-center p-4">
                <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                    aria-label="Cerrar" data-modal-close="true"></button>

                <form id="form-producto" novalidate role="dialog" aria-modal="true" aria-labelledby="pf-titulo"
                    class="relative w-full max-w-[380px] bg-[#EFE9E7] rounded-[36px] border-[2.5px] border-black p-6
                        shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col z-10 max-h-[92vh] overflow-y-auto
                        no-scrollbar animate-fade-in">
                    <h2 id="pf-titulo" class="font-poppins font-extrabold text-[#EE5622] text-[28px] tracking-tight
                        leading-none mb-4">${id ? 'Editar producto' : 'Nuevo producto'}</h2>

                    ${errores.general ? `
                        <p role="alert" class="font-poppins text-[13px] font-semibold text-[#B91C1C] mb-3">
                            ${esc(errores.general)}
                        </p>
                    ` : ''}

                    ${camposDeDescripcion(v, errores, categorias)}

                    ${camposDeVenta(v, errores, id)}

                    ${campoDeImagen(v, errores, imagenes)}

                    ${botonesDelFormulario(id, enviando)}
                </form>
            </div>
        `;
    }
};

// Renderizador de ventanas modales y diálogos flotantes
export function renderModals() {
    return Object.hasOwn(MODALES, Store.activeModal) ? MODALES[Store.activeModal]() : '';
}
