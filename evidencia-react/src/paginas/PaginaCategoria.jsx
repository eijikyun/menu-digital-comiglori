import { useState } from 'react';
import { useParams } from 'react-router-dom';
import Encabezado from '../componentes/Encabezado.jsx';
import BarraCategorias from '../componentes/BarraCategorias.jsx';
import GrillaProductos from '../componentes/GrillaProductos.jsx';
import EstadoCarga from '../componentes/EstadoCarga.jsx';
import VentanaOpciones from '../componentes/VentanaOpciones.jsx';
import { useProductos } from '../servicios/useProductos.js';

/**
 * Agrupa los productos por subcategoría, por ejemplo Rellenas y Sin relleno.
 * @param {object[]} productos Productos de una categoría
 * @returns {[string, object[]][]} Pares de subcategoría y sus productos
 */
function agruparPorSubcategoria(productos) {
    const grupos = new Map();
    for (const producto of productos) {
        const nombre = producto.subcategoria || '';
        grupos.set(nombre, [...(grupos.get(nombre) ?? []), producto]);
    }
    return [...grupos.entries()];
}

/**
 * Pantallas C03 y C04, una categoría del menú con sus productos por subcategoría (RF-02).
 * @returns {import('react').JSX.Element} La categoría
 */
export default function PaginaCategoria() {
    const { id } = useParams();
    const { productos, categorias, cargando, error } = useProductos();
    const [elegido, setElegido] = useState(null);

    const categoria = categorias.find(c => c.id === Number(id));
    const deLaCategoria = productos.filter(p => p.idCategoria === Number(id));

    return (
        <main className="pantalla">
            <Encabezado titulo={categoria?.nombre ?? 'Categoría'} volver="/" />
            <BarraCategorias categorias={categorias} />
            <EstadoCarga cargando={cargando} error={error} />
            {!cargando && !error && deLaCategoria.length === 0 && (
                <p className="mensaje-estado">Esta categoría no tiene productos disponibles.</p>
            )}
            {agruparPorSubcategoria(deLaCategoria).map(([subcategoria, lista]) => (
                <GrillaProductos key={subcategoria} titulo={subcategoria} productos={lista} alElegir={setElegido} />
            ))}
            {elegido && <VentanaOpciones producto={elegido} alCerrar={() => setElegido(null)} />}
        </main>
    );
}
