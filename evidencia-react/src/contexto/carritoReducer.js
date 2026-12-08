import { CANTIDAD_MAXIMA } from '../utilidades/opciones.js';

// Reducer del carrito: recibe el estado y una acción y devuelve el estado nuevo sin modificar el anterior.
// Cada línea es { clave, idProducto, nombre, imagen, precioUnitario, etiquetas, opciones, cantidad, nota, stock }.

/**
 * Limita la cantidad entre 1 y el menor valor entre el stock y el máximo por línea.
 * @param {number} cantidad Cantidad pedida
 * @param {number} stock Unidades disponibles del producto
 * @returns {number} Cantidad permitida
 */
export function limitarCantidad(cantidad, stock) {
    const maximo = Math.min(CANTIDAD_MAXIMA, Math.max(stock, 1));
    return Math.min(Math.max(1, Math.trunc(cantidad)), maximo);
}

/**
 * Arma la clave de una línea: el mismo producto con las mismas opciones y nota se suma en una sola línea.
 * @param {number} idProducto Identificador del producto
 * @param {object} opciones Opciones elegidas
 * @param {string} nota Detalles para cocina
 * @returns {string} Clave única de la línea
 */
export function claveDeLinea(idProducto, opciones, nota) {
    return `${idProducto}|${JSON.stringify(opciones)}|${nota.trim()}`;
}

/**
 * Agrega una línea o suma la cantidad si ya existe una igual.
 * @param {object[]} lineas Líneas actuales
 * @param {object} nueva Línea nueva
 * @returns {object[]} Líneas con el cambio
 */
function agregar(lineas, nueva) {
    const existente = lineas.find(linea => linea.clave === nueva.clave);
    if (!existente) return [...lineas, { ...nueva, cantidad: limitarCantidad(nueva.cantidad, nueva.stock) }];
    return lineas.map(linea =>
        linea.clave === nueva.clave
            ? { ...linea, cantidad: limitarCantidad(linea.cantidad + nueva.cantidad, linea.stock) }
            : linea
    );
}

/**
 * Reducer del carrito.
 * @param {object[]} lineas Estado actual
 * @param {{tipo: string, linea?: object, clave?: string, cantidad?: number}} accion Acción a aplicar
 * @returns {object[]} Estado nuevo
 */
export function carritoReducer(lineas, accion) {
    switch (accion.tipo) {
        case 'agregar':
            return agregar(lineas, accion.linea);
        case 'cambiarCantidad':
            return lineas.map(linea =>
                linea.clave === accion.clave
                    ? { ...linea, cantidad: limitarCantidad(accion.cantidad, linea.stock) }
                    : linea
            );
        case 'quitar':
            return lineas.filter(linea => linea.clave !== accion.clave);
        case 'vaciar':
            return [];
        default:
            return lineas;
    }
}

/**
 * Suma el valor de todas las líneas.
 * @param {object[]} lineas Líneas del carrito
 * @returns {number} Subtotal en pesos
 */
export function calcularSubtotal(lineas) {
    return lineas.reduce((suma, linea) => suma + linea.precioUnitario * linea.cantidad, 0);
}

/**
 * Cuenta las unidades del carrito para la burbuja del botón Carrito.
 * @param {object[]} lineas Líneas del carrito
 * @returns {number} Unidades en total
 */
export function contarUnidades(lineas) {
    return lineas.reduce((suma, linea) => suma + linea.cantidad, 0);
}
