import { useId } from 'react';

/**
 * Campo de formulario con su etiqueta y el mensaje de error debajo.
 * @param {{etiqueta: string, error?: string, como?: string, children?: import('react').ReactNode}} props
 * Texto de la etiqueta, mensaje de error, tipo de elemento (input, textarea o select) y opciones del select;
 * el resto de propiedades pasa directo al elemento
 * @returns {import('react').JSX.Element} El campo
 */
export default function Campo({ etiqueta, error, como = 'input', children, ...resto }) {
    const id = useId();
    const Elemento = como;
    const idError = `${id}-error`;
    return (
        <div className="campo">
            <label htmlFor={id}>{etiqueta}</label>
            <Elemento id={id} aria-invalid={Boolean(error)} aria-describedby={error ? idError : undefined} {...resto}>
                {children}
            </Elemento>
            {error && (
                <small id={idError} className="error-campo">
                    {error}
                </small>
            )}
        </div>
    );
}
