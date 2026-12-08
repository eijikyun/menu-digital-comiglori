import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Encabezado from '../componentes/Encabezado.jsx';
import EstadoCarga from '../componentes/EstadoCarga.jsx';
import TarjetaInventario from '../componentes/TarjetaInventario.jsx';
import { useSesion } from '../contexto/SesionContext.jsx';
import { useAviso } from '../contexto/AvisoContext.jsx';
import { api } from '../servicios/api.js';

/**
 * Pantalla A08, inventario del Administrador: productos por categoría, stock y acceso a crear o editar (RF-07, RF-08).
 * @returns {import('react').JSX.Element} El inventario
 */
export default function PaginaInventario() {
    const { token, salir } = useSesion();
    const mostrarAviso = useAviso();
    const navegar = useNavigate();
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [ocupado, setOcupado] = useState(null);

    // Carga el inventario al abrir la pantalla con el token del Administrador
    useEffect(() => {
        api.listarInventario(token)
            .then(respuesta => setProductos(respuesta.productos))
            .catch(falla => {
                // Si el token venció, se cierra la sesión y se pide ingresar de nuevo
                if (falla.estado === 401) {
                    salir();
                    navegar('/personal');
                }
                setError(falla.message);
            })
            .finally(() => setCargando(false));
    }, [token, salir, navegar]);

    /** Cierra la sesión y vuelve al menú del cliente. */
    function alSalir() {
        salir();
        navegar('/');
    }

    /**
     * Suma o resta una unidad en el servidor y cambia solo esa tarjeta, sin mover las demás.
     * @param {object} producto Producto de la tarjeta
     * @param {number} delta 1 para sumar o -1 para restar
     */
    async function alCambiarStock(producto, delta) {
        setOcupado(producto.id);
        try {
            const respuesta = await api.cambiarStock(producto.id, delta, token);
            setProductos(lista => lista.map(p => (p.id === producto.id ? respuesta.producto : p)));
        } catch (falla) {
            mostrarAviso(falla.errores?.stock || falla.message, 'error');
        } finally {
            setOcupado(null);
        }
    }

    const categorias = [...new Set(productos.map(p => p.categoria))];
    return (
        <main className="pantalla pantalla-admin">
            <Encabezado titulo="Inventario">
                <button type="button" className="boton-texto claro" onClick={alSalir}>
                    Salir
                </button>
            </Encabezado>
            <div className="barra-acciones">
                <h2>Productos</h2>
                <Link to="/admin/inventario/nuevo" className="boton-principal" aria-label="Agregar producto">
                    + Nuevo
                </Link>
            </div>
            <EstadoCarga cargando={cargando} error={error} />
            {categorias.map(categoria => (
                <section key={categoria} className="seccion-productos">
                    <h2>{categoria}</h2>
                    <div className="grilla">
                        {productos
                            .filter(p => p.categoria === categoria)
                            .map(producto => (
                                <TarjetaInventario
                                    key={producto.id}
                                    producto={producto}
                                    alCambiarStock={alCambiarStock}
                                    ocupado={ocupado === producto.id}
                                />
                            ))}
                    </div>
                </section>
            ))}
            <p className="nota-ayuda">Usa - y + para actualizar las existencias. En rojo, stock crítico.</p>
        </main>
    );
}
