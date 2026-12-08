import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCarrito } from '../contexto/CarritoContext.jsx';
import Encabezado from '../componentes/Encabezado.jsx';
import { formatearPrecio } from '../utilidades/formato.js';

/**
 * Pantalla C26, pedido enviado: muestra el número y el total que calculó el servidor.
 * @returns {import('react').JSX.Element} La confirmación
 */
export default function PaginaPedidoEnviado() {
    const { state } = useLocation();
    const { vaciar } = useCarrito();

    // El pedido ya quedó guardado en el servidor, entonces se vacía el carrito una vez
    useEffect(() => {
        if (state) vaciar();
    }, [state, vaciar]);
    return (
        <main className="pantalla">
            <Encabezado titulo="Pedido enviado" />
            <section className="vacio">
                <h2>¡Gracias por tu pedido!</h2>
                {state ? (
                    <>
                        <p>
                            Pedido número <strong>{state.numero}</strong> por{' '}
                            <strong>{formatearPrecio(state.total)}</strong>.
                        </p>
                        <p>{state.mensaje}</p>
                    </>
                ) : (
                    <p>Tu pedido ya está en manos de Ventas.</p>
                )}
                <Link to="/" className="boton-principal">
                    Volver al menú
                </Link>
            </section>
        </main>
    );
}
