/**
 * Control de cantidad con los botones Devolver uno y Cantidad + del diseño.
 * @param {{valor: number, maximo: number, alCambiar: (cantidad: number) => void, etiqueta?: string,
 * minimo?: number}} props Cantidad actual, máximo permitido, acción al cambiar, nombre para lectores de pantalla
 * y mínimo; en el carrito el mínimo es 0 para poder devolver la última unidad
 * @returns {import('react').JSX.Element} El control
 */
export default function ControlCantidad({ valor, maximo, alCambiar, etiqueta = 'Cantidad', minimo = 1 }) {
    return (
        <div className="control-cantidad" role="group" aria-label={etiqueta}>
            <button type="button" onClick={() => alCambiar(valor - 1)} disabled={valor <= minimo}>
                Devolver uno
            </button>
            <output aria-live="polite">{valor}</output>
            <button type="button" onClick={() => alCambiar(valor + 1)} disabled={valor >= maximo}>
                Cantidad +
            </button>
        </div>
    );
}
