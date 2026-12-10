// El dinero se calcula en centavos enteros para no perder decimales con números de punto flotante

const PRECIO = /^([0-9]{1,8})(?:\.([0-9]{1,2}))?$/;

/**
 * Convierte un valor de dinero en centavos. Acepta número o texto con máximo 2 decimales.
 * @param {unknown} valor Valor recibido en el JSON o leído de MySQL, por ejemplo "4500.50"
 * @returns {number|null} Centavos, o null si el valor no es un monto válido
 */
export function aCentavos(valor) {
    let texto = valor;
    if (typeof valor === 'number') {
        if (!Number.isFinite(valor)) return null;
        texto = String(valor);
    }
    if (typeof texto !== 'string') return null;
    const partes = PRECIO.exec(texto.trim());
    if (!partes) return null;
    return Number(partes[1]) * 100 + Number((partes[2] ?? '0').padEnd(2, '0'));
}

/**
 * Convierte centavos en el texto que guarda MySQL, por ejemplo 450050 en "4500.50".
 * @param {number} centavos Valor en centavos
 * @returns {string} Monto con 2 decimales
 */
export function aTexto(centavos) {
    const signo = centavos < 0 ? '-' : '';
    const absoluto = Math.abs(centavos);
    return `${signo}${Math.trunc(absoluto / 100)}.${String(absoluto % 100).padStart(2, '0')}`;
}
