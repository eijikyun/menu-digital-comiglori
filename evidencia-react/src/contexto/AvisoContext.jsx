import { createContext, useCallback, useContext, useRef, useState } from 'react';

const AvisoContext = createContext(null);

/**
 * Proveedor de avisos: muestra un mensaje corto abajo de la pantalla durante unos segundos.
 * @param {{children: import('react').ReactNode}} props Pantallas que muestran avisos
 * @returns {import('react').JSX.Element} El proveedor con el aviso
 */
export function ProveedorAvisos({ children }) {
    const [aviso, setAviso] = useState(null);
    const temporizador = useRef(null);

    // tipo: 'exito' o 'error'
    const mostrarAviso = useCallback((texto, tipo = 'exito') => {
        clearTimeout(temporizador.current);
        setAviso({ texto, tipo });
        temporizador.current = setTimeout(() => setAviso(null), 3000);
    }, []);

    return (
        <AvisoContext.Provider value={mostrarAviso}>
            {children}
            {aviso && (
                <p className={`aviso aviso-${aviso.tipo}`} role="status">
                    {aviso.texto}
                </p>
            )}
        </AvisoContext.Provider>
    );
}

/**
 * Hook que devuelve la función para mostrar un aviso.
 * @returns {(texto: string, tipo?: string) => void} Función mostrarAviso
 */
export function useAviso() {
    return useContext(AvisoContext);
}
