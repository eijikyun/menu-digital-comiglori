import TarjetaProducto from './TarjetaProducto.jsx';

/**
 * Sección con un título y las tarjetas de sus productos en dos columnas.
 * @param {{titulo?: string, productos: object[], alElegir: (producto: object) => void}} props
 * Título de la sección, productos y acción al elegir uno
 * @returns {import('react').JSX.Element|null} La sección, o nada si no hay productos
 */
export default function GrillaProductos({ titulo, productos, alElegir }) {
    if (productos.length === 0) return null;
    return (
        <section className="seccion-productos">
            {titulo && <h2>{titulo}</h2>}
            <div className="grilla">
                {productos.map(producto => (
                    <TarjetaProducto key={producto.id} producto={producto} alElegir={alElegir} />
                ))}
            </div>
        </section>
    );
}
