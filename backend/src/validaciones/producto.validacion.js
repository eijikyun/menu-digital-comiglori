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
 * Revisa los datos de un producto antes de guardarlos. No consulta la base de datos.
 * @param {object} cuerpo Datos recibidos: nombre, descripcion, subcategoria, tipo, precio, stock, imagen, idCategoria
 * @returns {{errores: Object<string, string>, datos: object}} Un mensaje por cada campo incorrecto y los datos limpios
 */
export function validarProducto(cuerpo) {
    const entrada = cuerpo && typeof cuerpo === 'object' ? cuerpo : {};
    const errores = {};

    const nombre = String(entrada.nombre ?? '').trim();
    if (nombre.length < 2 || nombre.length > 100) {
        errores.nombre = 'El nombre debe tener entre 2 y 100 caracteres';
    } else if (!TEXTO_CORTO.test(nombre)) {
        errores.nombre = 'El nombre solo puede tener letras, números y los signos . , \' & -';
    }

    const descripcion = String(entrada.descripcion ?? '').trim();
    if (descripcion.length > 255) {
        errores.descripcion = 'La descripción no puede pasar de 255 caracteres';
    }

    const subcategoria = String(entrada.subcategoria ?? '').trim();
    if (subcategoria && (subcategoria.length > 50 || !TEXTO_CORTO.test(subcategoria))) {
        errores.subcategoria = 'La subcategoría debe tener letras y máximo 50 caracteres';
    }

    const tipo = String(entrada.tipo ?? 'Simple').trim() || 'Simple';
    if (!TIPOS.includes(tipo)) {
        errores.tipo = `El tipo debe ser ${TIPOS.join(', ')}`;
    }

    const precio = aEntero(entrada.precio);
    if (Number.isNaN(precio)) {
        errores.precio = 'El precio debe ser un número entero en pesos';
    } else if (precio <= 0 || precio > PRECIO_MAXIMO) {
        errores.precio = `El precio debe ser mayor que 0 y no pasar de ${PRECIO_MAXIMO}`;
    }

    // Un campo de stock vacío se toma como 0 solo al crear; cualquier otro texto es un error
    const stockEscrito = entrada.stock === '' || entrada.stock === undefined ? 0 : entrada.stock;
    const stock = aEntero(stockEscrito);
    if (Number.isNaN(stock)) {
        errores.stock = 'El stock debe ser un número entero';
    } else if (stock < 0 || stock > STOCK_MAXIMO) {
        errores.stock = `El stock debe estar entre 0 y ${STOCK_MAXIMO}`;
    }

    const imagen = String(entrada.imagen ?? '').trim();
    if (!imagen) {
        errores.imagen = 'Elige una imagen para el producto';
    } else if (!listarImagenes().includes(imagen)) {
        errores.imagen = 'La imagen elegida no existe en el menú';
    }

    const idCategoria = aEntero(entrada.idCategoria);
    if (Number.isNaN(idCategoria) || idCategoria < 1) {
        errores.idCategoria = 'Elige una categoría';
    }

    return {
        errores,
        datos: {
            nombre,
            descripcion: descripcion || null,
            subcategoria: subcategoria || null,
            tipo,
            precio,
            stock,
            imagen,
            idCategoria
        }
    };
}
