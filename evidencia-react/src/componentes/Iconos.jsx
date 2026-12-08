// Iconos dibujados con SVG para no depender de emojis ni de librerías externas

/**
 * Icono de casa para el botón Home.
 * @returns {import('react').JSX.Element} El icono
 */
export function IconoCasa() {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M3 11 12 3l9 8" />
            <path d="M5 10v10h14V10" />
        </svg>
    );
}

/**
 * Icono de carrito de compras.
 * @returns {import('react').JSX.Element} El icono
 */
export function IconoCarrito() {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M2 3h3l2.5 12h11L21 7H6.2" />
            <circle cx="9" cy="20" r="1.5" />
            <circle cx="18" cy="20" r="1.5" />
        </svg>
    );
}

/**
 * Icono de lupa para el buscador.
 * @returns {import('react').JSX.Element} El icono
 */
export function IconoLupa() {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            aria-hidden="true"
        >
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 5 5" />
        </svg>
    );
}
