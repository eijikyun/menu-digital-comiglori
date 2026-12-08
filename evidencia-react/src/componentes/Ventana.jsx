import { useEffect, useRef } from 'react';

/**
 * Ventana modal con el elemento dialog de HTML: bloquea el fondo y se cierra con Escape o con el botón Cerrar.
 * @param {{titulo: string, alCerrar: () => void, children: import('react').ReactNode}} props
 * Título, acción al cerrar y contenido
 * @returns {import('react').JSX.Element} La ventana
 */
export default function Ventana({ titulo, alCerrar, children }) {
    const referencia = useRef(null);

    // Al montarse se abre como modal; el evento cancel llega cuando el usuario oprime Escape
    useEffect(() => {
        const dialogo = referencia.current;
        dialogo.showModal();
        return () => dialogo.close();
    }, []);

    return (
        <dialog
            ref={referencia}
            className="ventana"
            aria-labelledby="titulo-ventana"
            onCancel={evento => {
                evento.preventDefault();
                alCerrar();
            }}
        >
            <div className="cabecera-ventana">
                <h2 id="titulo-ventana">{titulo}</h2>
                <button type="button" className="boton-cerrar" onClick={alCerrar} aria-label="Cerrar">
                    &#10005;
                </button>
            </div>
            {children}
        </dialog>
    );
}
