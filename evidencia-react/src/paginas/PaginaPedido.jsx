import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Encabezado from '../componentes/Encabezado.jsx';
import Campo from '../componentes/Campo.jsx';
import { useCarrito } from '../contexto/CarritoContext.jsx';
import { useSesion } from '../contexto/SesionContext.jsx';
import { useAviso } from '../contexto/AvisoContext.jsx';
import { api } from '../servicios/api.js';
import { formatearPrecio } from '../utilidades/formato.js';
import { COSTO_ENVIO } from '../utilidades/opciones.js';
import { validarDireccion } from '../utilidades/validaciones.js';

/**
 * Resumen de las líneas, el envío y el total, como en las pantallas C23 y C24.
 * @param {{lineas: object[], subtotal: number, envio: number}} props Datos del pedido
 * @returns {import('react').JSX.Element} El resumen
 */
function Resumen({ lineas, subtotal, envio }) {
    return (
        <section className="tarjeta-formulario" aria-labelledby="titulo-resumen">
            <h2 id="titulo-resumen">Resumen del pedido</h2>
            <ul className="lista-resumen">
                {lineas.map(linea => (
                    <li key={linea.clave}>
                        <span>
                            {linea.cantidad} x {linea.nombre}
                            {linea.etiquetas.length > 0 && <small> {linea.etiquetas.join(', ')}</small>}
                        </span>
                        <span>{formatearPrecio(linea.precioUnitario * linea.cantidad)}</span>
                    </li>
                ))}
                <li>
                    <span>Envío</span>
                    <span>{formatearPrecio(envio)}</span>
                </li>
            </ul>
            <p className="total">
                Total <strong>{formatearPrecio(subtotal + envio)}</strong>
            </p>
        </section>
    );
}

/**
 * Pantallas C21 a C24: ¿Será domicilio?, dirección y resumen. Envía el pedido a la API (RF-04).
 * El servidor recalcula los precios con la base de datos; el total de aquí es solo informativo.
 * @returns {import('react').JSX.Element} El paso del pedido
 */
export default function PaginaPedido() {
    const { lineas, subtotal } = useCarrito();
    const { token, usuario } = useSesion();
    const mostrarAviso = useAviso();
    const navegar = useNavigate();
    const [domicilio, setDomicilio] = useState(false);
    const [direccion, setDireccion] = useState('');
    const [error, setError] = useState('');
    const [enviando, setEnviando] = useState(false);

    if (usuario?.rol !== 'Cliente') return <Navigate to="/cuenta" replace />;
    if (lineas.length === 0) return <Navigate to="/carrito" replace />;

    /**
     * Valida la dirección si es domicilio y envía el pedido con la sesión del cliente.
     * @param {import('react').FormEvent} evento Envío del formulario
     */
    async function alEnviar(evento) {
        evento.preventDefault();
        const errorDireccion = domicilio ? validarDireccion(direccion) : '';
        setError(errorDireccion);
        if (errorDireccion) return;
        setEnviando(true);
        try {
            const pedido = {
                tipo: domicilio ? 'Domicilio' : 'Recoger',
                direccion: domicilio ? direccion.trim() : undefined,
                lineas: lineas.map(({ idProducto, cantidad, nota, opciones }) => ({
                    idProducto,
                    cantidad,
                    nota,
                    opciones
                }))
            };
            const respuesta = await api.enviarPedido(pedido, token);
            // El carrito se vacía en la pantalla de confirmación, así este paso no redirige al carrito vacío
            navegar('/pedido/enviado', { state: respuesta });
        } catch (falla) {
            mostrarAviso(falla.message, 'error');
        } finally {
            setEnviando(false);
        }
    }

    return (
        <main className="pantalla">
            <Encabezado titulo="Tu pedido" volver="/carrito" />
            <form onSubmit={alEnviar} noValidate>
                <fieldset className="tarjeta-formulario grupo-opciones">
                    <legend>¿Será domicilio?</legend>
                    <label className="opcion">
                        <input
                            type="radio"
                            name="entrega"
                            value="Domicilio"
                            checked={domicilio}
                            onChange={() => setDomicilio(true)}
                        />
                        Sí, a domicilio, envío de {formatearPrecio(COSTO_ENVIO)}
                    </label>
                    <label className="opcion">
                        <input
                            type="radio"
                            name="entrega"
                            value="Recoger"
                            checked={!domicilio}
                            onChange={() => setDomicilio(false)}
                        />
                        No, lo recojo en el restaurante
                    </label>
                    {domicilio && (
                        <Campo
                            etiqueta="Ingresa tu domicilio"
                            placeholder="Calle, número y barrio"
                            maxLength={200}
                            value={direccion}
                            onChange={evento => setDireccion(evento.target.value)}
                            error={error}
                            autoComplete="street-address"
                        />
                    )}
                </fieldset>
                <Resumen lineas={lineas} subtotal={subtotal} envio={domicilio ? COSTO_ENVIO : 0} />
                <button type="submit" className="boton-principal ancho" disabled={enviando}>
                    {enviando ? 'Enviando...' : 'Enviar pedido'}
                </button>
            </form>
        </main>
    );
}
