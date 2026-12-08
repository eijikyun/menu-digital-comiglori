import { Link } from 'react-router-dom';
import { formatearPrecio, rutaImagen } from '../utilidades/formato.js';

// Igual que en el servidor: desde estas unidades el stock se marca en rojo
const STOCK_CRITICO = 5;

/**
 * Tarjeta del inventario: al tocarla se edita el producto y los botones suman o restan una unidad (RF-07).
 * @param {{producto: object, alCambiarStock: (producto: object, delta: number) => void, ocupado: boolean}} props
 * Producto, acción para el stock y si hay una petición en curso
 * @returns {import('react').JSX.Element} La tarjeta
 */
export default function TarjetaInventario({ producto, alCambiarStock, ocupado }) {
    const critico = producto.stock <= STOCK_CRITICO;
    return (
        <article className={`tarjeta-inventario ${producto.activo ? '' : 'inhabilitado'}`}>
            <Link to={`/admin/inventario/${producto.id}`} aria-label={`Editar ${producto.nombre}`}>
                <img src={rutaImagen(producto.imagen)} alt="" loading="lazy" />
                {!producto.activo && <span className="etiqueta-agotado">Inhabilitado</span>}
                <h3>{producto.nombre}</h3>
                <p className="precio">{formatearPrecio(producto.precio)}</p>
            </Link>
            <div className="control-stock" role="group" aria-label={`Stock de ${producto.nombre}`}>
                <button
                    type="button"
                    onClick={() => alCambiarStock(producto, -1)}
                    disabled={ocupado || producto.stock <= 0}
                    aria-label="Restar una unidad"
                >
                    -
                </button>
                <span className={critico ? 'stock-critico' : ''}>Stock: {producto.stock}</span>
                <button
                    type="button"
                    onClick={() => alCambiarStock(producto, 1)}
                    disabled={ocupado}
                    aria-label="Sumar una unidad"
                >
                    +
                </button>
            </div>
        </article>
    );
}
