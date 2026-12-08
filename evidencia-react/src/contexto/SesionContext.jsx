import { createContext, useContext, useMemo, useState } from 'react';
import { api } from '../servicios/api.js';

const SesionContext = createContext(null);
const LLAVE = 'comiglori-sesion';

/**
 * Lee la sesión guardada en la pestaña. El token vence en el servidor a las 8 horas.
 * @returns {{token: string, usuario: object}|null} La sesión o null
 */
function leerSesion() {
    try {
        return JSON.parse(sessionStorage.getItem(LLAVE));
    } catch {
        return null;
    }
}

/**
 * Proveedor de la sesión: guarda el token JWT y los datos del usuario que ingresó.
 * La contraseña se revisa en el servidor con bcrypt; el navegador nunca la guarda.
 * @param {{children: import('react').ReactNode}} props Pantallas que usan la sesión
 * @returns {import('react').JSX.Element} El proveedor
 */
export function ProveedorSesion({ children }) {
    const [sesion, setSesion] = useState(leerSesion);

    // Las acciones se crean una sola vez, así las pantallas las pueden usar en sus efectos
    const acciones = useMemo(() => {
        /**
         * Guarda la sesión en el estado y en la pestaña.
         * @param {{token: string, usuario: object}|null} nueva Sesión nueva, o null para cerrarla
         */
        function guardar(nueva) {
            setSesion(nueva);
            if (nueva) sessionStorage.setItem(LLAVE, JSON.stringify(nueva));
            else sessionStorage.removeItem(LLAVE);
        }
        return crearAcciones(guardar);
    }, []);

    const valor = { token: sesion?.token ?? null, usuario: sesion?.usuario ?? null, ...acciones };
    return <SesionContext.Provider value={valor}>{children}</SesionContext.Provider>;
}

/**
 * Crea las acciones de la sesión que llaman a la API de autenticación.
 * @param {(sesion: object|null) => void} guardar Función que guarda o borra la sesión
 * @returns {object} ingresar, registrar y salir
 */
function crearAcciones(guardar) {
    return {
        ingresar: async (email, password) => {
            const nueva = await api.ingresar(email, password);
            guardar(nueva);
            return nueva.usuario;
        },
        registrar: async datos => {
            const nueva = await api.registrarCliente(datos);
            guardar(nueva);
            return nueva.usuario;
        },
        salir: () => guardar(null)
    };
}

/**
 * Hook para leer la sesión y sus acciones.
 * @returns {object} Token, usuario, ingresar, registrar y salir
 */
export function useSesion() {
    return useContext(SesionContext);
}
