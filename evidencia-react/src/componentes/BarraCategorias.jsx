import { NavLink } from 'react-router-dom';

// Foto de cada categoría; las que no estén aquí usan el logo
const FOTOS = {
    Arepas: '/assets/productos/cat-arepas.jpg',
    Bebidas: '/assets/productos/cat-bebidas.jpg',
    Fritos: '/assets/productos/cat-fritos.jpg'
};

/**
 * Accesos circulares a cada categoría del menú.
 * @param {{categorias: {id: number, nombre: string}[]}} props Categorías que vienen de la API
 * @returns {import('react').JSX.Element} La barra de categorías
 */
export default function BarraCategorias({ categorias }) {
    return (
        <nav className="barra-categorias" aria-label="Categorías">
            {categorias.map(categoria => (
                <NavLink key={categoria.id} to={`/categoria/${categoria.id}`} className="acceso-categoria">
                    <img src={FOTOS[categoria.nombre] ?? '/assets/ic_comiglori_logo.png'} alt="" />
                    {categoria.nombre}
                </NavLink>
            ))}
        </nav>
    );
}
