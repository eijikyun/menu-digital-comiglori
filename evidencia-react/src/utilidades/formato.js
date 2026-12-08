/**
 * Escribe un valor en pesos colombianos con separador de miles, como en el diseño: 5.000 COP.
 * @param {number} valor Valor en pesos
 * @returns {string} El valor con formato
 */
export function formatearPrecio(valor) {
    return `${Number(valor || 0).toLocaleString('es-CO')} COP`;
}

/**
 * Convierte la ruta de imagen guardada en la base de datos en una ruta que sirve el servidor.
 * @param {string} imagen Ruta como ./assets/productos/arepa-carne.jpg
 * @returns {string} Ruta absoluta como /assets/productos/arepa-carne.jpg
 */
export function rutaImagen(imagen) {
    if (!imagen) return '/assets/ic_comiglori_logo.png';
    return imagen.replace(/^\.\//, '/');
}

/**
 * Quita tildes y mayúsculas para comparar textos en la búsqueda.
 * @param {string} texto Texto original
 * @returns {string} Texto normalizado
 */
export function normalizar(texto) {
    return String(texto ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}
