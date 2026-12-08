import { useNavigate } from 'react-router-dom';

/**
 * Barra naranja superior con el título de la pantalla y, si se pide, el botón para volver.
 * @param {{titulo: string, volver?: string|number, children?: import('react').ReactNode}} props
 * Título, a dónde vuelve la flecha y contenido extra a la derecha
 * @returns {import('react').JSX.Element} El encabezado
 */
export default function Encabezado({ titulo, volver, children }) {
    const navegar = useNavigate();
    return (
        <header className="encabezado">
            {volver !== undefined && (
                <button type="button" className="boton-volver" onClick={() => navegar(volver)} aria-label="Volver">
                    &#8592;
                </button>
            )}
            <h1 className="titulo-bagel">{titulo}</h1>
            {children}
        </header>
    );
}
