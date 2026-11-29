// Catálogo de íconos vectoriales SVG

export const Icons = {
    // Código QR para el botón de escanear la mesa
    qr: (className = 'w-6 h-6') => `
        <svg xmlns="http://www.w3.org/2000/svg" class="${className}" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1"></rect>
            <rect x="14" y="3" width="7" height="7" rx="1"></rect>
            <rect x="3" y="14" width="7" height="7" rx="1"></rect>
            <path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4M20 17v.01"></path>
        </svg>
    `,

    // Flecha hacia la izquierda
    arrowLeft: (className = 'w-6 h-6', strokeWidth = 2.5) => `
        <svg xmlns="http://www.w3.org/2000/svg" class="${className}" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
            <path d="m12 19-7-7 7-7"/>
            <path d="M19 12H5"/>
        </svg>
    `,

    // Ícono de búsqueda naranja
    search: (className = 'w-7 h-7') => `
        <svg class="${className}" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.5 3C6.81 3 3 6.81 3 11.5C3 16.19 6.81 20 11.5 20C13.48 20 15.3 19.32 16.74 18.18L22.28 23.72C22.67 24.11 23.3 24.11 23.69 23.72C24.08 23.33 24.08 22.7 23.69 22.31L18.18 16.74C19.32 15.3 20 13.48 20 11.5C20 6.81 16.19 3 11.5 3ZM11.5 6.5C14.26 6.5 16.5 8.74 16.5 11.5C16.5 14.26 14.26 16.5 11.5 16.5C8.74 16.5 6.5 14.26 6.5 11.5C6.5 8.74 8.74 6.5 11.5 6.5Z" fill="#EE5622"/>
        </svg>
    `,
    searchOrange: (className = 'w-7 h-7') => `
        <svg class="${className}" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.5 3C6.81 3 3 6.81 3 11.5C3 16.19 6.81 20 11.5 20C13.48 20 15.3 19.32 16.74 18.18L22.28 23.72C22.67 24.11 23.3 24.11 23.69 23.72C24.08 23.33 24.08 22.7 23.69 22.31L18.18 16.74C19.32 15.3 20 13.48 20 11.5C20 6.81 16.19 3 11.5 3ZM11.5 6.5C14.26 6.5 16.5 8.74 16.5 11.5C16.5 14.26 14.26 16.5 11.5 16.5C8.74 16.5 6.5 14.26 6.5 11.5C6.5 8.74 8.74 6.5 11.5 6.5Z" fill="#EE5622"/>
        </svg>
    `,

    // Flecha circular rellena gris
    arrowBackGreyCircle: (className = 'w-8 h-8') => `
        <svg class="${className}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="13" fill="#B5AEA6" stroke="#000000" stroke-width="1.5"/>
            <path d="M18 10.5L12.5 16L18 21.5L19.5 20L15.5 16L19.5 12Z" fill="#FFFFFF"/>
        </svg>
    `,

    // Flecha circular de contorno
    arrowBackOutlineCircle: (className = 'w-8 h-8') => `
        <svg class="${className}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="13" fill="#EFE9E7" stroke="#000000" stroke-width="1.8"/>
            <path d="M17 11L12 16L17 21" stroke="#000000" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `,

    // Ícono de casita para navegación HOME
    homeHouse: (className = 'w-7 h-6', fillColor = 'currentColor') => `
        <svg class="${className}" viewBox="0 0 26 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M13 1C8 1 3.5 4.5 1.5 8.5C0.8 10 1.8 11.5 3.5 11.5H6.5V17.5C6.5 19.5 8 21 10 21H16C18 21 19.5 19.5 19.5 17.5V11.5H22.5C24.2 11.5 25.2 10 24.5 8.5C22.5 4.5 18 1 13 1ZM15.5 19H10.5C9.7 19 9 18.3 9 17.5V15.5C9 14.4 9.9 13.5 11 13.5H15C16.1 13.5 17 14.4 17 15.5V17.5C17 18.3 16.3 19 15.5 19Z" fill="${fillColor}"/>
        </svg>
    `,
    home: (className = 'w-7 h-6') => `
        <svg class="${className}" viewBox="0 0 26 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M13 1C8 1 3.5 4.5 1.5 8.5C0.8 10 1.8 11.5 3.5 11.5H6.5V17.5C6.5 19.5 8 21 10 21H16C18 21 19.5 19.5 19.5 17.5V11.5H22.5C24.2 11.5 25.2 10 24.5 8.5C22.5 4.5 18 1 13 1ZM15.5 19H10.5C9.7 19 9 18.3 9 17.5V15.5C9 14.4 9.9 13.5 11 13.5H15C16.1 13.5 17 14.4 17 15.5V17.5C17 18.3 16.3 19 15.5 19Z" fill="currentColor"/>
        </svg>
    `,

    // Ícono de carrito de compras para navegación CARRITO
    cartShopping: (className = 'w-7 h-6', fillColor = 'currentColor') => `
        <svg class="${className}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.5 2.5C0.7 2.5 0 3.2 0 4C0 4.8 0.7 5.5 1.5 5.5H2.8C3.7 5.5 4.5 6.1 4.8 7L7.5 13.8C7.9 14.8 8.9 15.5 10 15.5H19C20.1 15.5 21 14.8 21.4 13.8L23.8 7.5C24.3 6.2 23.3 4.8 21.9 4.8H5.8L5.2 3.5C4.6 2.3 3.4 1.5 2 1.5L1.5 2.5Z" fill="${fillColor}"/>
            <path d="M6.5 16.5C6.5 17.6 7.4 18.5 8.5 18.5H19C19.8 18.5 20.5 17.8 20.5 17C20.5 16.2 19.8 15.5 19 15.5H8.5C7.4 15.5 6.5 16.4 6.5 17.5Z" fill="${fillColor}"/>
            <circle cx="7.5" cy="19.5" r="2.5" fill="${fillColor}"/>
            <circle cx="17.5" cy="19.5" r="2.5" fill="${fillColor}"/>
        </svg>
    `,
    shoppingBag: (className = 'w-7 h-6') => `
        <svg class="${className}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.5 2.5C0.7 2.5 0 3.2 0 4C0 4.8 0.7 5.5 1.5 5.5H2.8C3.7 5.5 4.5 6.1 4.8 7L7.5 13.8C7.9 14.8 8.9 15.5 10 15.5H19C20.1 15.5 21 14.8 21.4 13.8L23.8 7.5C24.3 6.2 23.3 4.8 21.9 4.8H5.8L5.2 3.5C4.6 2.3 3.4 1.5 2 1.5L1.5 2.5Z" fill="currentColor"/>
            <path d="M6.5 16.5C6.5 17.6 7.4 18.5 8.5 18.5H19C19.8 18.5 20.5 17.8 20.5 17C20.5 16.2 19.8 15.5 19 15.5H8.5C7.4 15.5 6.5 16.4 6.5 17.5Z" fill="currentColor"/>
            <circle cx="7.5" cy="19.5" r="2.5" fill="currentColor"/>
            <circle cx="17.5" cy="19.5" r="2.5" fill="currentColor"/>
        </svg>
    `,

    // Íconos vectoriales de Categorías
    categoryArepa: (className = 'w-7 h-7') => `
        <svg class="${className}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 4C9.37 4 4 9.37 4 16C4 22.63 9.37 28 16 28C22.63 28 28 22.63 28 16C28 15.2 27.92 14.42 27.78 13.66C25.5 14.8 22.8 14.2 21.2 12.6C19.6 11 19 8.3 20.14 6C18.82 4.7 17.08 4 16 4Z" fill="#EFE9E7" stroke="#000000" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
            <path d="M11 13V19" stroke="#000000" stroke-width="2" stroke-linecap="round"/>
            <path d="M15 11V21" stroke="#000000" stroke-width="2" stroke-linecap="round"/>
            <path d="M19 16V20" stroke="#000000" stroke-width="2" stroke-linecap="round"/>
        </svg>
    `,

    categoryBebida: (className = 'w-7 h-7') => `
        <svg class="${className}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.5 10L19.5 4" stroke="#000000" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M7.5 10H24.5" stroke="#000000" stroke-width="2.8" stroke-linecap="round"/>
            <path d="M9.5 10.5L11.5 26C11.6 26.8 12.3 27.5 13.2 27.5H18.8C19.7 27.5 20.4 26.8 20.5 26L22.5 10.5" fill="#EFE9E7" stroke="#000000" stroke-width="2.2" stroke-linejoin="round"/>
        </svg>
    `,

    categoryFritos: (className = 'w-7 h-7') => `
        <svg class="${className}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.5 4.5H17.5V7H14.5V4.5Z" fill="#000000" stroke="#000000" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M13.5 7H18.5V11L21.5 14.5V26C21.5 27 20.6 28 19.5 28H12.5C11.4 28 10.5 27 10.5 26V14.5L13.5 11V7Z" fill="#EFE9E7" stroke="#000000" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
        </svg>
    `,

    arepaCategory: (className = 'w-7 h-7') => {
        return Icons.categoryArepa(className);
    },

    getCategoryIcon: (catName = 'Arepas', className = 'w-7 h-7') => {
        const norm = (catName || '').toLowerCase().trim();
        if (norm.includes('arepa')) return Icons.categoryArepa(className);
        if (norm.includes('bebida') || norm.includes('drink') || norm.includes('cafe')) {
            return Icons.categoryBebida(className);
        }
        if (norm.includes('frito') || norm.includes('empanada') || norm.includes('snack')) {
            return Icons.categoryFritos(className);
        }
        return Icons.categoryArepa(className);
    },

    // Casilla de verificación marcada
    checkboxChecked: (className = 'w-6 h-6') => `
        <svg class="${className}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2.5" y="2.5" width="27" height="27" rx="8.5" fill="#EE5622" stroke="#000000" stroke-width="2.5"/>
            <path d="M7 15.5C5.8 13.8 6.8 11.5 8.8 12.2C10.2 12.7 11.5 14.5 13.2 17.5L23.2 5.5C24.5 4 27 4.5 27.8 6.5C28.5 8.2 27.5 10.2 26 12L15 25.5C13.8 27 11.5 27 10.2 25.5L7 21C5.8 19.5 5.8 17.2 7 15.5Z" fill="#EFE9E7" stroke="#000000" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
        </svg>
    `,

    // Casilla de verificación desmarcada
    checkboxUnchecked: (className = 'w-6 h-6') => `
        <svg class="${className}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2.5" y="2.5" width="27" height="27" rx="8.5" fill="#EFE9E7" stroke="#000000" stroke-width="2.5"/>
        </svg>
    `,

    // Ícono de WhatsApp
    whatsapp: (className = 'w-5 h-5') => `
        <svg class="${className}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20.52 3.45C18.24 1.25 15.24 0.01 12.05 0C5.46 0 0.1 5.36 0.1 11.95C0.1 14.06 0.65 16.11 1.7 17.92L0 24L6.34 22.35C8.09 23.55 10.04 24.01 12.05 24H12.05C18.63 24 24 18.64 24 12.05C24 8.86 22.76 5.86 20.52 3.45ZM12.05 21.98C10.26 21.98 8.51 21.5 6.98 20.6L6.62 20.39L2.86 21.37L3.86 17.72L3.62 17.35C2.63 15.78 2.11 13.96 2.11 12.1C2.11 6.61 6.59 2.14 12.09 2.14C14.75 2.14 17.25 3.18 19.13 5.05C21.01 6.93 22.05 9.43 22.05 12.09C22.02 17.58 17.54 21.98 12.05 21.98ZM17.51 14.39C17.21 14.24 15.75 13.52 15.48 13.42C15.21 13.32 15.01 13.27 14.81 13.57C14.61 13.87 14.04 14.54 13.87 14.74C13.7 14.94 13.53 14.96 13.23 14.81C12.93 14.66 11.97 14.35 10.83 13.34C9.95 12.55 9.35 11.58 9.18 11.28C9.01 10.98 9.16 10.82 9.31 10.67C9.44 10.54 9.6 10.33 9.75 10.16C9.9 9.99 9.95 9.87 10.05 9.67C10.15 9.47 10.1 9.3 10.02 9.15C9.95 9 9.35 7.54 9.1 6.95C8.86 6.37 8.62 6.45 8.44 6.44C8.27 6.43 8.07 6.43 7.87 6.43C7.67 6.43 7.35 6.5 7.08 6.8C6.81 7.1 6.04 7.82 6.04 9.28C6.04 10.74 7.1 12.15 7.25 12.35C7.4 12.55 9.35 15.55 12.33 16.84C13.04 17.15 13.59 17.33 14.02 17.47C14.73 17.7 15.38 17.67 15.89 17.59C16.46 17.5 17.65 16.87 17.9 16.18C18.15 15.49 18.15 14.89 18.08 14.77C18 14.65 17.8 14.57 17.51 14.39Z" fill="currentColor"/>
        </svg>
    `,

    // Flechas y chevrons de menús desplegables
    dropdownChevronDown: (className = 'w-4 h-4', strokeColor = '#FFFFFF') => `
        <svg class="${className}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 9L12 15L18 9" stroke="${strokeColor}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `,
    chevronDown: (className = 'w-5 h-5') => `
        <svg xmlns="http://www.w3.org/2000/svg" class="${className}" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="m6 9 6 6 6-6"/>
        </svg>
    `,
    dropdownChevronUp: (className = 'w-4 h-4', strokeColor = '#FFFFFF') => `
        <svg class="${className}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 15L12 9L6 15" stroke="${strokeColor}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `,

    // Símbolos de acción
    plus: (className = 'w-4 h-4') => `
        <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14"/>
            <path d="M12 5v14"/>
        </svg>
    `,
    minus: (className = 'w-4 h-4') => `
        <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14"/>
        </svg>
    `,
    close: (className = 'w-5 h-5') => `
        <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 6 6 18"/>
            <path d="m6 6 12 12"/>
        </svg>
    `,
    check: (className = 'w-5 h-5') => `
        <svg xmlns="http://www.w3.org/2000/svg" class="${className}" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 6 9 17l-5-5"/>
        </svg>
    `,
    pencil: (className = 'w-4 h-4', strokeColor = 'currentColor') => `
        <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="${strokeColor}" stroke-width="2.2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
        </svg>
    `,
    triangleDown: (className = 'w-3 h-3', fillColor = 'currentColor') => `
        <svg class="${className}" viewBox="0 0 12 12" fill="${fillColor}">
            <path d="M2 4L6 9L10 4H2Z"/>
        </svg>
    `,
    foodOutline: (className = 'w-8 h-8', strokeColor = '#541B17') => `
        <svg class="${className}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="11" stroke="${strokeColor}" stroke-width="1.8" stroke-dasharray="2 2"/>
            <path d="M11 15C11.5 17 11.5 20 11 22" stroke="${strokeColor}" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M16 14C16.5 17 16.5 21 16 23" stroke="${strokeColor}" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M21 15C21.5 17 21.5 20 21 22" stroke="${strokeColor}" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M13 8C13 8 14 6.5 13 5" stroke="${strokeColor}" stroke-width="1.3" stroke-linecap="round"/>
            <path d="M16 8.5C16 8.5 17 7 16 5.5" stroke="${strokeColor}" stroke-width="1.3" stroke-linecap="round"/>
            <path d="M19 8C19 8 20 6.5 19 5" stroke="${strokeColor}" stroke-width="1.3" stroke-linecap="round"/>
        </svg>
    `
};
