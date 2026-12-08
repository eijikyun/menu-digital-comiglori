import { formatearPrecio, rutaImagen } from '../utilidades/formato.js';

/**
 * Tarjeta de un producto del menú con foto, nombre y precio. Si no hay stock se muestra agotado y no se puede elegir.
 * @param {{producto: object, alElegir: (producto: object) => void}} props Producto y acción al tocar la tarjeta
 * @returns {import('react').JSX.Element} La tarjeta
 */
export default function TarjetaProducto({ producto, alElegir }) {
    const agotado = producto.stock <= 0;
    return (
        <article className={`tarjeta-producto ${agotado ? 'agotado' : ''}`}>
            <button
                type="button"
                onClick={() => alElegir(producto)}
                disabled={agotado}
                aria-label={`${producto.nombre}, ${formatearPrecio(producto.precio)}${agotado ? ', agotado' : ''}`}
            >
                <img src={rutaImagen(producto.imagen)} alt="" loading="lazy" />
                {agotado && <span className="etiqueta-agotado">Agotado</span>}
                <h3>{producto.nombre}</h3>
                <p className="precio">{formatearPrecio(producto.precio)}</p>
            </button>
        </article>
    );
}
