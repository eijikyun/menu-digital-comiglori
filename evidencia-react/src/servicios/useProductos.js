import { useEffect, useState } from 'react';
import { api } from './api.js';

/**
 * Hook que carga los productos activos y las categorías del menú desde la API.
 * @returns {{productos: object[], categorias: object[], cargando: boolean, error: string}} Datos del menú
 */
export function useProductos() {
    const [estado, setEstado] = useState({ productos: [], categorias: [], cargando: true, error: '' });

    // Se carga una sola vez al abrir la pantalla. Si la pantalla se cierra antes de la respuesta, no se usa.
    useEffect(() => {
        let vigente = true;
        Promise.all([api.listarProductos(), api.listarCategorias()])
            .then(([respuestaProductos, respuestaCategorias]) => {
                if (!vigente) return;
                setEstado({
                    productos: respuestaProductos.productos,
                    categorias: respuestaCategorias.categorias,
                    cargando: false,
                    error: ''
                });
            })
            .catch(falla => vigente && setEstado(previo => ({ ...previo, cargando: false, error: falla.message })));
        return () => {
            vigente = false;
        };
    }, []);

    return estado;
}
