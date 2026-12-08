import { Navigate } from 'react-router-dom';
import { useSesion } from '../contexto/SesionContext.jsx';

/**
 * Deja ver una pantalla solo al usuario con el rol indicado; si no, lo manda a ingresar.
 * El servidor vuelve a revisar el token y el rol en cada petición, esto solo ordena la navegación.
 * @param {{rol: string, children: import('react').ReactNode}} props Rol que puede entrar y pantalla protegida
 * @returns {import('react').JSX.Element} La pantalla o la redirección
 */
export default function RutaProtegida({ rol, children }) {
    const { usuario } = useSesion();
    if (!usuario || usuario.rol !== rol) return <Navigate to="/personal" replace />;
    return children;
}
