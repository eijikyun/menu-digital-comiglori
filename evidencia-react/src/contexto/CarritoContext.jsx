import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { carritoReducer, calcularSubtotal, contarUnidades } from './carritoReducer.js';

const CarritoContext = createContext(null);
const LLAVE = 'comiglori-carrito';

/**
 * Lee el carrito guardado en el navegador, para no perderlo al recargar la página.
 * @returns {object[]} Líneas guardadas o una lista vacía
 */
function leerGuardado() {
    try {
        const guardado = JSON.parse(localStorage.getItem(LLAVE));
        return Array.isArray(guardado) ? guardado : [];
    } catch {
        return [];
    }
}

/**
 * Proveedor del carrito: comparte las líneas y las acciones con todas las pantallas.
 * @param {{children: import('react').ReactNode}} props Pantallas que usan el carrito
 * @returns {import('react').JSX.Element} El proveedor
 */
export function ProveedorCarrito({ children }) {
    const [lineas, despachar] = useReducer(carritoReducer, [], leerGuardado);

    // Cada cambio del carrito se guarda en el navegador
    useEffect(() => {
        localStorage.setItem(LLAVE, JSON.stringify(lineas));
    }, [lineas]);

    // Las acciones se crean una sola vez, así las pantallas las pueden usar en sus efectos
    const acciones = useMemo(
        () => ({
            agregar: linea => despachar({ tipo: 'agregar', linea }),
            cambiarCantidad: (clave, cantidad) => despachar({ tipo: 'cambiarCantidad', clave, cantidad }),
            quitar: clave => despachar({ tipo: 'quitar', clave }),
            vaciar: () => despachar({ tipo: 'vaciar' })
        }),
        []
    );

    const valor = { lineas, subtotal: calcularSubtotal(lineas), unidades: contarUnidades(lineas), ...acciones };
    return <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>;
}

/**
 * Hook para usar el carrito desde cualquier componente.
 * @returns {object} Líneas, totales y acciones del carrito
 */
export function useCarrito() {
    return useContext(CarritoContext);
}
