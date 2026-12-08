import { useState } from 'react';
import { Link } from 'react-router-dom';
import BarraCategorias from '../componentes/BarraCategorias.jsx';
import GrillaProductos from '../componentes/GrillaProductos.jsx';
import { IconoLupa } from '../componentes/Iconos.jsx';
import EstadoCarga from '../componentes/EstadoCarga.jsx';
import VentanaOpciones from '../componentes/VentanaOpciones.jsx';
import { useProductos } from '../servicios/useProductos.js';

/**
 * Pantalla C01, menú principal: buscador, categorías y los productos agrupados por categoría (RF-02).
 * @returns {import('react').JSX.Element} El menú
 */
export default function PaginaMenu() {
    const { productos, categorias, cargando, error } = useProductos();
    const [elegido, setElegido] = useState(null);

    return (
        <main className="pantalla">
            <header className="cabecera-menu">
                <Link to="/buscar" className="buscador-falso">
                    <IconoLupa /> Buscar
                </Link>
                <Link to="/personal" className="acceso-personal" aria-label="Ingreso del personal">
                    <img src="/assets/productos/perfil-admin.png" alt="" />
                </Link>
            </header>
            <BarraCategorias categorias={categorias} />
            <EstadoCarga cargando={cargando} error={error} />
            {categorias.map(categoria => (
                <GrillaProductos
                    key={categoria.id}
                    titulo={categoria.nombre}
                    productos={productos.filter(p => p.idCategoria === categoria.id)}
                    alElegir={setElegido}
                />
            ))}
            {elegido && <VentanaOpciones producto={elegido} alCerrar={() => setElegido(null)} />}
        </main>
    );
}
