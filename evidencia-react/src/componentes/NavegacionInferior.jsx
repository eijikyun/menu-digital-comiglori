import { NavLink } from 'react-router-dom';
import { useCarrito } from '../contexto/CarritoContext.jsx';
import { IconoCarrito, IconoCasa } from './Iconos.jsx';

/**
 * Barra flotante inferior del cliente con los botones Home y Carrito. El carrito muestra cuántas unidades lleva.
 * @returns {import('react').JSX.Element} La navegación inferior
 */
export default function NavegacionInferior() {
    const { unidades } = useCarrito();
    return (
        <nav className="navegacion-inferior" aria-label="Navegación principal">
            <NavLink to="/" end className="enlace-navegacion">
                <IconoCasa />
                Home
            </NavLink>
            <NavLink to="/carrito" className="enlace-navegacion">
                <IconoCarrito />
                Carrito
                {unidades > 0 && <span className="burbuja">{unidades}</span>}
            </NavLink>
        </nav>
    );
}
