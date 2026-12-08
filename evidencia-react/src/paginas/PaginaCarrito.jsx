import { Link, useNavigate } from 'react-router-dom';
import Encabezado from '../componentes/Encabezado.jsx';
import LineaCarrito from '../componentes/LineaCarrito.jsx';
import { useCarrito } from '../contexto/CarritoContext.jsx';
import { useSesion } from '../contexto/SesionContext.jsx';
import { formatearPrecio } from '../utilidades/formato.js';

/**
 * Pantallas C09 y C10, carrito con sus líneas y el total, o el aviso de carrito vacío (RF-03).
 * Para hacer el pedido se necesita la cuenta del cliente; si no ha ingresado, va primero a Mi cuenta.
 * @returns {import('react').JSX.Element} El carrito
 */
export default function PaginaCarrito() {
    const { lineas, subtotal } = useCarrito();
    const { usuario } = useSesion();
    const navegar = useNavigate();

    if (lineas.length === 0) {
        return (
            <main className="pantalla">
                <Encabezado titulo="Carrito" volver="/" />
                <section className="vacio">
                    <h2>Tu carrito está vacío</h2>
                    <p>Elige algo del menú para empezar tu pedido.</p>
                    <Link to="/" className="boton-principal">
                        Ver el menú
                    </Link>
                </section>
            </main>
        );
    }

    const esCliente = usuario?.rol === 'Cliente';
    return (
        <main className="pantalla">
            <Encabezado titulo="Carrito" volver="/">
                {esCliente && (
                    <Link to="/cuenta" className="boton-texto claro">
                        Mi cuenta
                    </Link>
                )}
            </Encabezado>
            <ul className="lista-carrito">
                {lineas.map(linea => (
                    <LineaCarrito key={linea.clave} linea={linea} />
                ))}
            </ul>
            <footer className="barra-total">
                <p>
                    Total <strong>{formatearPrecio(subtotal)}</strong>
                </p>
                <button
                    type="button"
                    className="boton-principal"
                    onClick={() => navegar(esCliente ? '/pedido' : '/cuenta')}
                >
                    Hacer pedido
                </button>
            </footer>
        </main>
    );
}
