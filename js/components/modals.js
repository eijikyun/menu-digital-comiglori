import { Store } from '../store.js';
import { MODALES_DE_MESA } from './modals/mesa.js';
import { MODALES_DE_PRODUCTO } from './modals/producto.js';
import { MODALES_DE_PEDIDO } from './modals/pedido.js';
import { MODALES_DE_FORMULARIO } from './modals/formularioProducto.js';

// Una función por modal; la clave es el nombre que se guarda en Store.activeModal
const MODALES = {
    ...MODALES_DE_MESA,
    ...MODALES_DE_PRODUCTO,
    ...MODALES_DE_PEDIDO,
    ...MODALES_DE_FORMULARIO
};

// Renderizador de ventanas modales y diálogos flotantes
export function renderModals() {
    return Object.hasOwn(MODALES, Store.activeModal) ? MODALES[Store.activeModal]() : '';
}
