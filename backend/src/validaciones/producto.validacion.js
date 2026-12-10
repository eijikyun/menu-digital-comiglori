import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Carpeta con las fotos del menú; solo se pueden elegir imágenes que estén en ella
const CARPETA_IMAGENES = fileURLToPath(new URL('../../../assets/productos/', import.meta.url));
const NO_ES_DE_PRODUCTO = /^(cat|perfil|icono|fondo)-/;

export const TIPOS = ['Arepa', 'Bebida', 'Simple'];
export const PRECIO_MAXIMO = 1000000;
export const STOCK_MAXIMO = 100000;
// A partir de estas unidades el stock se resalta en rojo, igual que en la app
export const STOCK_CRITICO = 5;

// Letras con tilde, números, espacio y algunos signos; no deja pasar etiquetas como <script>
const TEXTO_CORTO = /^[\p{L}\p{N} .,'&-]+$/u;

/**
 * Lista las imágenes que se pueden asignar a un producto.
 * @returns {string[]} Rutas como ./assets/productos/arepa-carne.jpg
 */
export function listarImagenes() {
    return readdirSync(CARPETA_IMAGENES)
        .filter(archivo => /\.(jpg|png)$/i.test(archivo) && !NO_ES_DE_PRODUCTO.test(archivo))
        .map(archivo => `./assets/productos/${archivo}`);
}

/**
 * Convierte un valor del formulario o del JSON en un número entero.
 * @param {unknown} valor Número o texto escrito por el usuario
 * @returns {number} El entero, o NaN si el valor no es un entero
 */
export function aEntero(valor) {
    if (typeof valor === 'number') {
        return Number.isInteger(valor) ? valor : NaN;
    }
    if (typeof valor === 'string' && /^-?\d+$/.test(valor.trim())) {
        return Number(valor.trim());
    }
    return NaN;
}

/**
 * Revisa el nombre del producto.
 * @param {string} nombre Nombre ya sin espacios sobrantes
 * @returns {string|null} El mensaje de error, o null si es válido
 */
function errorDeNombre(nombre) {
    if (nombre.length < 2 || nombre.length > 100) {
        return 'El nombre debe tener entre 2 y 100 caracteres';
    }
    return TEXTO_CORTO.test(nombre) ? null : "El nombre solo puede tener letras, números y los signos . , ' & -";
}

/**
 * Revisa la descripción, que es opcional.
 * @param {string} descripcion Descripción sin espacios sobrantes
 * @returns {string|null} El mensaje de error, o null si es válida
 */
function errorDeDescripcion(descripcion) {
    return descripcion.length > 255 ? 'La descripción no puede pasar de 255 caracteres' : null;
}

/**
 * Revisa la subcategoría, que es opcional.
 * @param {string} subcategoria Subcategoría sin espacios sobrantes
 * @returns {string|null} El mensaje de error, o null si es válida
 */
function errorDeSubcategoria(subcategoria) {
    if (!subcategoria) return null;
    const valida = subcategoria.length <= 50 && TEXTO_CORTO.test(subcategoria);
    return valida ? null : 'La subcategoría debe tener letras y máximo 50 caracteres';
}

/**
 * Revisa el tipo de producto.
 * @param {string} tipo Uno de Arepa, Bebida o Simple
 * @returns {string|null} El mensaje de error, o null si es válido
 */
function errorDeTipo(tipo) {
    return TIPOS.includes(tipo) ? null : `El tipo debe ser ${TIPOS.join(', ')}`;
}

/**
 * Revisa el precio en pesos.
 * @param {number} precio Entero, o NaN si lo escrito no era un entero
 * @returns {string|null} El mensaje de error, o null si es válido
 */
function errorDePrecio(precio) {
    if (Number.isNaN(precio)) return 'El precio debe ser un número entero en pesos';
    if (precio <= 0 || precio > PRECIO_MAXIMO) return `El precio debe ser mayor que 0 y no pasar de ${PRECIO_MAXIMO}`;
    return null;
}

/**
 * Revisa las existencias.
 * @param {number} stock Entero, o NaN si lo escrito no era un entero
 * @returns {string|null} El mensaje de error, o null si es válido
 */
function errorDeStock(stock) {
    if (Number.isNaN(stock)) return 'El stock debe ser un número entero';
    if (stock < 0 || stock > STOCK_MAXIMO) return `El stock debe estar entre 0 y ${STOCK_MAXIMO}`;
    return null;
}

/**
 * Revisa que la imagen elegida sea una de las del menú.
 * @param {string} imagen Ruta como ./assets/productos/arepa-carne.jpg
 * @returns {string|null} El mensaje de error, o null si es válida
 */
function errorDeImagen(imagen) {
    if (!imagen) return 'Elige una imagen para el producto';
    return listarImagenes().includes(imagen) ? null : 'La imagen elegida no existe en el menú';
}

/**
 * Revisa el formato del identificador de categoría. Que exista se comprueba en el servicio.
 * @param {number} idCategoria Entero, o NaN si lo escrito no era un entero
 * @returns {string|null} El mensaje de error, o null si es válido
 */
function errorDeCategoria(idCategoria) {
    return Number.isNaN(idCategoria) || idCategoria < 1 ? 'Elige una categoría' : null;
}

// Cada campo con la función que lo revisa
const REGLAS = {
    nombre: errorDeNombre,
    descripcion: errorDeDescripcion,
    subcategoria: errorDeSubcategoria,
    tipo: errorDeTipo,
    precio: errorDePrecio,
    stock: errorDeStock,
    imagen: errorDeImagen,
    idCategoria: errorDeCategoria
};

/**
 * Convierte lo recibido en valores listos para revisar: texto sin espacios sobrantes y enteros.
 * @param {object} entrada Datos recibidos del formulario o del JSON
 * @returns {object} Los ocho campos del producto, con NaN en los números que no eran enteros
 */
function limpiarEntrada(entrada) {
    // Un campo de stock vacío se toma como 0 solo al crear; cualquier otro texto es un error
    const stockEscrito = entrada.stock === '' || entrada.stock === undefined ? 0 : entrada.stock;
    return {
        nombre: String(entrada.nombre ?? '').trim(),
        descripcion: String(entrada.descripcion ?? '').trim(),
        subcategoria: String(entrada.subcategoria ?? '').trim(),
        tipo: String(entrada.tipo ?? 'Simple').trim() || 'Simple',
        precio: aEntero(entrada.precio),
        stock: aEntero(stockEscrito),
        imagen: String(entrada.imagen ?? '').trim(),
        idCategoria: aEntero(entrada.idCategoria)
    };
}

/**
 * Revisa los datos de un producto antes de guardarlos. No consulta la base de datos.
 * @param {object} cuerpo Datos recibidos: nombre, descripcion, subcategoria, tipo, precio, stock, imagen, idCategoria
 * @returns {{errores: Object<string, string>, datos: object}} Un mensaje por cada campo incorrecto y los datos limpios
 */
export function validarProducto(cuerpo) {
    const entrada = cuerpo && typeof cuerpo === 'object' ? cuerpo : {};
    const limpios = limpiarEntrada(entrada);
    const errores = {};

    for (const [campo, revisar] of Object.entries(REGLAS)) {
        const mensaje = revisar(limpios[campo]);
        if (mensaje) errores[campo] = mensaje;
    }

    const datos = {
        ...limpios,
        descripcion: limpios.descripcion || null,
        subcategoria: limpios.subcategoria || null
    };
    return { errores, datos };
}
