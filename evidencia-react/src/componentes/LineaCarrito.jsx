import ControlCantidad from './ControlCantidad.jsx';
import { useCarrito } from '../contexto/CarritoContext.jsx';
import { formatearPrecio, rutaImagen } from '../utilidades/formato.js';
import { CANTIDAD_MAXIMA } from '../utilidades/opciones.js';

/**
 * Una línea del carrito con foto, opciones, nota y control de cantidad. Devolver la última unidad la quita.
 * @param {{linea: object}} props Línea del carrito
 * @returns {import('react').JSX.Element} La línea
 */
export default function LineaCarrito({ linea }) {
    const { cambiarCantidad, quitar } = useCarrito();

    /**
     * Cambia la cantidad o quita la línea si llega a cero.
     * @param {number} cantidad Cantidad nueva
     */
    function alCambiar(cantidad) {
        if (cantidad < 1) quitar(linea.clave);
        else cambiarCantidad(linea.clave, cantidad);
    }

    return (
        <li className="linea-carrito">
            <img src={rutaImagen(linea.imagen)} alt="" />
            <div className="detalle-linea">
                <h3>{linea.nombre}</h3>
                <p className="precio">{formatearPrecio(linea.precioUnitario * linea.cantidad)}</p>
                {linea.etiquetas.length > 0 && <p className="etiquetas">{linea.etiquetas.join(', ')}</p>}
                <p className="nota">{linea.nota || 'Sin detalles del usuario'}</p>
                <ControlCantidad
                    valor={linea.cantidad}
                    maximo={Math.min(CANTIDAD_MAXIMA, linea.stock)}
                    alCambiar={alCambiar}
                    minimo={0}
                    etiqueta={`Cantidad de ${linea.nombre}`}
                />
                <button type="button" className="boton-texto" onClick={() => quitar(linea.clave)}>
                    Quitar
                </button>
            </div>
        </li>
    );
}
