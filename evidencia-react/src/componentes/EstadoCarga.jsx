/**
 * Muestra el mensaje de carga o de error mientras llegan los datos de la API.
 * @param {{cargando: boolean, error: string}} props Estado de la petición
 * @returns {import('react').JSX.Element|null} El mensaje, o nada si ya hay datos
 */
export default function EstadoCarga({ cargando, error }) {
    if (cargando) return <p className="mensaje-estado">Cargando el menú...</p>;
    if (error) {
        return (
            <p className="mensaje-estado error" role="alert">
                {error}
            </p>
        );
    }
    return null;
}
