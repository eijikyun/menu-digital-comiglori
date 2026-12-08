import { rutaImagen } from '../utilidades/formato.js';

/**
 * Cuadrícula para elegir la foto del producto entre las imágenes del menú que entrega la API.
 * @param {{imagenes: string[], valor: string, alCambiar: (imagen: string) => void, error?: string}} props
 * Imágenes disponibles, imagen elegida, acción al elegir y mensaje de error
 * @returns {import('react').JSX.Element} El selector
 */
export default function SelectorImagen({ imagenes, valor, alCambiar, error }) {
    return (
        <fieldset className="selector-imagen">
            <legend>Foto del producto</legend>
            <div className="opciones-imagen">
                {imagenes.map(imagen => (
                    <label key={imagen} className={imagen === valor ? 'elegida' : ''}>
                        <input
                            type="radio"
                            name="imagen"
                            value={imagen}
                            checked={imagen === valor}
                            onChange={() => alCambiar(imagen)}
                            className="solo-lectores"
                        />
                        <img src={rutaImagen(imagen)} alt={imagen.split('/').pop()} />
                    </label>
                ))}
            </div>
            {error && <small className="error-campo">{error}</small>}
        </fieldset>
    );
}
