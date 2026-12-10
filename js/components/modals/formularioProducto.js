import { Store, esc } from '../../store.js';
import { UI } from '../uiComponents.js';

// Imagen transparente para la vista previa mientras no se elige ninguna foto
const IMAGEN_VACIA = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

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

// Ventana para crear o editar un producto
export const MODALES_DE_FORMULARIO = {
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
