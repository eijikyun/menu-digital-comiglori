// Opciones de cada tipo de producto. Son las mismas que usa el servidor para calcular el precio final,
// aquí solo sirven para mostrarle al cliente el valor antes de enviar el pedido.
export const TIPOS_AREPA = { Aliñada: 0, Simple: -200 };
export const ANADIDOS = { carne: { precio: 1000, etiqueta: '+Carne' }, queso: { precio: 500, etiqueta: '+Queso' } };
export const TAMANOS = { Pequeño: -300, Mediano: 0, Grande: 500 };
export const COSTO_ENVIO = 2000;
export const CANTIDAD_MAXIMA = 20;

/**
 * Opciones con las que empieza la ventana ¿Cómo lo quieres? según el tipo de producto.
 * @param {string} tipo Arepa, Bebida o Simple
 * @returns {object} Opciones iniciales
 */
export function opcionesIniciales(tipo) {
    if (tipo === 'Arepa') return { tipo: 'Aliñada', adicionales: [] };
    if (tipo === 'Bebida') return { tamano: 'Mediano' };
    return {};
}

/**
 * Calcula el precio de una unidad con las opciones elegidas y las etiquetas que las describen.
 * @param {{precio: number, tipo: string}} producto Producto del menú
 * @param {object} opciones Tipo de arepa, adicionales o tamaño
 * @returns {{precio: number, etiquetas: string[]}} Precio unitario y etiquetas
 */
export function calcularPrecioUnitario(producto, opciones = {}) {
    const base = Number(producto.precio);
    if (producto.tipo === 'Arepa') {
        const tipo = Object.hasOwn(TIPOS_AREPA, opciones.tipo) ? opciones.tipo : 'Aliñada';
        const adicionales = (opciones.adicionales || []).filter(clave => Object.hasOwn(ANADIDOS, clave));
        const extra = adicionales.reduce((suma, clave) => suma + ANADIDOS[clave].precio, 0);
        const etiquetas = [tipo, ...adicionales.map(clave => ANADIDOS[clave].etiqueta)];
        return { precio: base + TIPOS_AREPA[tipo] + extra, etiquetas };
    }
    if (producto.tipo === 'Bebida') {
        const tamano = Object.hasOwn(TAMANOS, opciones.tamano) ? opciones.tamano : 'Mediano';
        return { precio: base + TAMANOS[tamano], etiquetas: [tamano] };
    }
    return { precio: base, etiquetas: [] };
}
