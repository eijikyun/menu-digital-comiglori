import { Route, Routes, useLocation } from 'react-router-dom';
import NavegacionInferior from './componentes/NavegacionInferior.jsx';
import RutaProtegida from './componentes/RutaProtegida.jsx';
import PaginaMenu from './paginas/PaginaMenu.jsx';
import PaginaBuscar from './paginas/PaginaBuscar.jsx';
import PaginaCategoria from './paginas/PaginaCategoria.jsx';
import PaginaCarrito from './paginas/PaginaCarrito.jsx';
import PaginaCuenta from './paginas/PaginaCuenta.jsx';
import PaginaPedido from './paginas/PaginaPedido.jsx';
import PaginaPedidoEnviado from './paginas/PaginaPedidoEnviado.jsx';
import PaginaIngresoPersonal from './paginas/PaginaIngresoPersonal.jsx';
import PaginaInventario from './paginas/PaginaInventario.jsx';
import PaginaProducto from './paginas/PaginaProducto.jsx';

// Pantallas del cliente que muestran la barra inferior Home y Carrito
const CON_NAVEGACION = ['/', '/buscar', '/carrito'];

/**
 * Componente raíz: define las rutas de cada pantalla del prototipo.
 * @returns {import('react').JSX.Element} La aplicación
 */
export default function App() {
    const { pathname } = useLocation();
    const conNavegacion = CON_NAVEGACION.includes(pathname) || pathname.startsWith('/categoria/');

    return (
        <div className="contenedor-app">
            <Routes>
                <Route path="/" element={<PaginaMenu />} />
                <Route path="/buscar" element={<PaginaBuscar />} />
                <Route path="/categoria/:id" element={<PaginaCategoria />} />
                <Route path="/carrito" element={<PaginaCarrito />} />
                <Route path="/cuenta" element={<PaginaCuenta />} />
                <Route path="/pedido" element={<PaginaPedido />} />
                <Route path="/pedido/enviado" element={<PaginaPedidoEnviado />} />
                <Route path="/personal" element={<PaginaIngresoPersonal />} />
                <Route
                    path="/admin/inventario"
                    element={
                        <RutaProtegida rol="Administrador">
                            <PaginaInventario />
                        </RutaProtegida>
                    }
                />
                <Route
                    path="/admin/inventario/nuevo"
                    element={
                        <RutaProtegida rol="Administrador">
                            <PaginaProducto />
                        </RutaProtegida>
                    }
                />
                <Route
                    path="/admin/inventario/:id"
                    element={
                        <RutaProtegida rol="Administrador">
                            <PaginaProducto />
                        </RutaProtegida>
                    }
                />
                <Route
                    path="*"
                    element={
                        <main className="pantalla">
                            <p className="mensaje-estado">Página no encontrada.</p>
                        </main>
                    }
                />
            </Routes>
            {conNavegacion && <NavegacionInferior />}
        </div>
    );
}
