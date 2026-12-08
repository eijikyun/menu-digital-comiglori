// Validaciones del navegador. Son las mismas reglas del servidor, que vuelve a revisar todo:
// aquí solo sirven para avisarle al usuario antes de enviar.
const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TELEFONO = /^3[0-9]{9}$/;
const NOMBRE = /^[A-Za-zÁÉÍÓÚÑáéíóúñü ]{2,50}$/;
const TEXTO_CORTO = /^[\p{L}\p{N} .,'&-]+$/u;

/**
 * Revisa el formulario de ingreso.
 * @param {{email: string, password: string}} datos Correo y contraseña
 * @returns {Object<string, string>} Un mensaje por campo con error
 */
export function validarIngreso({ email, password }) {
    const errores = {};
    if (!CORREO.test(email.trim())) errores.email = 'Escribe un correo válido';
    if (!password) errores.password = 'Escribe la contraseña';
    return errores;
}

/**
 * Revisa el formulario de cuenta nueva del cliente.
 * @param {{nombres: string, apellidos: string, email: string, telefono: string, password: string}} datos Datos
 * @returns {Object<string, string>} Un mensaje por campo con error
 */
export function validarRegistro({ nombres, apellidos, email, telefono, password }) {
    const errores = {};
    if (!NOMBRE.test(nombres.trim())) errores.nombres = 'Escribe tus nombres, solo letras';
    if (!NOMBRE.test(apellidos.trim())) errores.apellidos = 'Escribe tus apellidos, solo letras';
    if (!CORREO.test(email.trim())) errores.email = 'El correo no es válido';
    if (!TELEFONO.test(telefono.trim())) errores.telefono = 'El celular debe tener 10 dígitos y empezar por 3';
    if (password.length < 8) errores.password = 'La contraseña debe tener al menos 8 caracteres';
    return errores;
}

/**
 * Revisa la dirección del domicilio.
 * @param {string} direccion Dirección escrita por el cliente
 * @returns {string} Mensaje de error, o texto vacío si es válida
 */
export function validarDireccion(direccion) {
    const limpia = direccion.trim();
    return limpia.length < 5 || limpia.length > 200 ? 'Escribe la dirección completa para el domicilio' : '';
}

/**
 * Revisa el formulario de producto del Administrador (RF-06).
 * @param {object} producto Campos del formulario como texto
 * @returns {Object<string, string>} Un mensaje por campo con error
 */
export function validarProducto(producto) {
    const errores = {};
    const nombre = producto.nombre.trim();
    if (nombre.length < 2 || nombre.length > 100 || !TEXTO_CORTO.test(nombre)) {
        errores.nombre = 'El nombre debe tener entre 2 y 100 caracteres, sin signos raros';
    }
    if (producto.descripcion.trim().length > 255) errores.descripcion = 'Máximo 255 caracteres';
    if (!enteroEntre(producto.precio, 1, 1000000)) errores.precio = 'El precio debe ser un entero entre 1 y 1.000.000';
    if (!enteroEntre(producto.stock, 0, 100000)) errores.stock = 'El stock debe ser un entero entre 0 y 100.000';
    if (!producto.idCategoria) errores.idCategoria = 'Elige una categoría';
    if (!producto.imagen) errores.imagen = 'Elige una imagen';
    return errores;
}

/**
 * Revisa que un texto sea un número entero sin signos dentro de un rango.
 * @param {string} texto Valor escrito en el formulario
 * @param {number} minimo Valor mínimo permitido
 * @param {number} maximo Valor máximo permitido
 * @returns {boolean} true si es un entero dentro del rango
 */
function enteroEntre(texto, minimo, maximo) {
    return /^\d+$/.test(texto) && Number(texto) >= minimo && Number(texto) <= maximo;
}
