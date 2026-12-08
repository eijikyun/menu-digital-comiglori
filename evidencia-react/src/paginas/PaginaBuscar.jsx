import { useState } from 'react';
import Encabezado from '../componentes/Encabezado.jsx';
import GrillaProductos from '../componentes/GrillaProductos.jsx';
import EstadoCarga from '../componentes/EstadoCarga.jsx';
import VentanaOpciones from '../componentes/VentanaOpciones.jsx';
import { useProductos } from '../servicios/useProductos.js';
import { normalizar } from '../utilidades/formato.js';

/**
 * Pantalla C02, buscar: filtra el menú mientras el cliente escribe, sin importar tildes ni mayúsculas (RF-02).
 * @returns {import('react').JSX.Element} La búsqueda
 */
export default function PaginaBuscar() {
    const { productos, cargando, error } = useProductos();
    const [texto, setTexto] = useState('');
    const [elegido, setElegido] = useState(null);

    const busqueda = normalizar(texto);
    const encontrados = busqueda
        ? productos.filter(p => normalizar(`${p.nombre} ${p.categoria} ${p.subcategoria ?? ''}`).includes(busqueda))
        : [];

    return (
        <main className="pantalla">
            <Encabezado titulo="Buscar" volver="/" />
            <form role="search" className="formulario-busqueda" onSubmit={evento => evento.preventDefault()}>
                <label htmlFor="texto-busqueda" className="solo-lectores">
                    Buscar en el menú
                </label>
                <input
                    id="texto-busqueda"
                    type="search"
                    placeholder="Arepa, café, empanada..."
                    autoFocus
                    maxLength={60}
                    value={texto}
                    onChange={evento => setTexto(evento.target.value)}
                />
            </form>
            <EstadoCarga cargando={cargando} error={error} />
            {busqueda && encontrados.length === 0 && (
                <p className="mensaje-estado">No encontramos productos con «{texto.trim()}».</p>
            )}
            <GrillaProductos productos={encontrados} alElegir={setElegido} />
            {elegido && <VentanaOpciones producto={elegido} alCerrar={() => setElegido(null)} />}
        </main>
    );
}
