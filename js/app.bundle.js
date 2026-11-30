// Todos los módulos de js/ en un solo archivo para abrir index.html sin servidor.
(function () {
"use strict";

// ===== components/icons.js =====
// Catálogo de íconos vectoriales SVG

const Icons = {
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


// ===== components/retroPatternBg.js =====
// Contenedor con fondo retro de patrón
function retroPatternBg(contentHtml, className = '', contentClassName = '') {
    return `
        <div class="relative w-full h-full min-h-[600px] bg-[#C6471E] lg:bg-transparent overflow-hidden flex flex-col
            ${className}">
            <svg
                class="absolute inset-0 w-full h-full pointer-events-none lg:hidden"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 360 800"
                preserveAspectRatio="xMidYMid slice"
            >
                <path fill="#C6471E" d="M0,0h360v800h-360z" />
                <path fill="#B03A14" d="M30,100 A60,80 0 1 0 150,100 A60,80 0 1 0 30,100 Z" />
                <path fill="#D85828" d="M60,100 A30,40 0 1 0 120,100 A30,40 0 1 0 60,100 Z" />
                <path fill="#B03A14" d="M210,100 A60,80 0 1 0 330,100 A60,80 0 1 0 210,100 Z" />
                <path fill="#D85828" d="M240,100 A30,40 0 1 0 300,100 A30,40 0 1 0 240,100 Z" />
                <path fill="#B03A14" d="M30,260 A60,80 0 1 0 150,260 A60,80 0 1 0 30,260 Z" />
                <path fill="#D85828" d="M60,260 A30,40 0 1 0 120,260 A30,40 0 1 0 60,260 Z" />
                <path fill="#B03A14" d="M210,260 A60,80 0 1 0 330,260 A60,80 0 1 0 210,260 Z" />
                <path fill="#D85828" d="M240,260 A30,40 0 1 0 300,260 A30,40 0 1 0 240,260 Z" />
                <path fill="#B03A14" d="M30,420 A60,80 0 1 0 150,420 A60,80 0 1 0 30,420 Z" />
                <path fill="#D85828" d="M60,420 A30,40 0 1 0 120,420 A30,40 0 1 0 60,420 Z" />
                <path fill="#B03A14" d="M210,420 A60,80 0 1 0 330,420 A60,80 0 1 0 210,420 Z" />
                <path fill="#D85828" d="M240,420 A30,40 0 1 0 300,420 A30,40 0 1 0 240,420 Z" />
                <path fill="#B03A14" d="M30,580 A60,80 0 1 0 150,580 A60,80 0 1 0 30,580 Z" />
                <path fill="#D85828" d="M60,580 A30,40 0 1 0 120,580 A30,40 0 1 0 60,580 Z" />
                <path fill="#B03A14" d="M210,580 A60,80 0 1 0 330,580 A60,80 0 1 0 210,580 Z" />
                <path fill="#D85828" d="M240,580 A30,40 0 1 0 300,580 A30,40 0 1 0 240,580 Z" />
                <path fill="#B03A14" d="M30,740 A60,80 0 1 0 150,740 A60,80 0 1 0 30,740 Z" />
                <path fill="#D85828" d="M60,740 A30,40 0 1 0 120,740 A30,40 0 1 0 60,740 Z" />
                <path fill="#B03A14" d="M210,740 A60,80 0 1 0 330,740 A60,80 0 1 0 210,740 Z" />
                <path fill="#D85828" d="M240,740 A30,40 0 1 0 300,740 A30,40 0 1 0 240,740 Z" />
            </svg>

            <div class="relative z-10 w-full h-full lg:flex-1 flex flex-col
                ${contentClassName || 'items-center justify-center'}">
                ${contentHtml}
            </div>
        </div>
    `;
}


// ===== store.js =====
// Store global y datos del estado de la aplicación

// Formato de precio en pesos colombianos
const precioCOP = (v) => `${Number(v).toLocaleString('en-US')}-COP`;

// Escapa texto escrito por el usuario antes de insertarlo en el HTML
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[c]));

const STOCK_CRITICO = 5;

// Dirección del servidor del Menú Digital
const API_URL = 'http://localhost:3000/api/v1';

// Pantalla inicial y pantallas permitidas de cada rol del personal
const ROLES = {
    Administrador: {
        inicio: 'admin_profiles',
        pantallas: [
            'admin_profiles',
            'admin_dashboard',
            'admin_inventory',
            'admin_reports',
            'admin_roles',
            'sales',
            'kitchen'
        ]
    },
    Ventas: { inicio: 'sales', pantallas: ['sales'] },
    Cocina: { inicio: 'kitchen', pantallas: ['kitchen'] },
    Cliente: { inicio: 'home', pantallas: [] }
};

// Catálogo inicial de productos
const INITIAL_PRODUCTS = [
    {
        id: '1',
        name: 'Arepa con carne',
        title: 'Arepa con carne',
        category: 'Arepas',
        subcategory: 'Rellenas',
        price: 5000,
        priceStr: precioCOP(5000),
        image: './assets/productos/arepa-carne.jpg',
        stock: 3,
        tipo: 'arepa',
        popular: true,
        description: 'Arepa de maíz asada rellena de carne desmechada, queso costeño y salsa de la casa.'
    },
    {
        id: '2',
        name: 'Arepa con queso',
        title: 'Arepa con queso',
        category: 'Arepas',
        subcategory: 'Rellenas',
        price: 3000,
        priceStr: precioCOP(3000),
        image: './assets/productos/arepa-queso.jpg',
        stock: 18,
        tipo: 'arepa',
        popular: true,
        description: 'Arepa asada rellena de queso mozzarella derretido y mantequilla.'
    },
    {
        id: '3',
        name: 'Arepa con pollo',
        title: 'Arepa con pollo',
        category: 'Arepas',
        subcategory: 'Rellenas',
        price: 5000,
        priceStr: precioCOP(5000),
        image: './assets/productos/arepa-pollo.jpg',
        stock: 12,
        tipo: 'arepa',
        popular: true,
        description: 'Arepa rellena de pollo desmechado en salsa criolla con ensalada fresca.'
    },
    {
        id: '4',
        name: 'Arepa trifásica',
        title: 'Arepa trifásica',
        category: 'Arepas',
        subcategory: 'Rellenas',
        price: 6000,
        priceStr: precioCOP(6000),
        image: './assets/productos/arepa-pollo.jpg',
        stock: 9,
        tipo: 'arepa',
        popular: false,
        description: 'Arepa con carne, pollo y queso para los de buen apetito.'
    },
    {
        id: '5',
        name: 'Simple',
        title: 'Simple',
        category: 'Arepas',
        subcategory: 'Sin relleno',
        price: 500,
        priceStr: precioCOP(500),
        image: './assets/productos/arepa-simple.jpg',
        stock: 40,
        tipo: 'simple',
        popular: false,
        description: 'Tradicional arepa de maíz blanco asada al punto.'
    },
    {
        id: '6',
        name: 'Aliñada',
        title: 'Aliñada',
        category: 'Arepas',
        subcategory: 'Sin relleno',
        price: 1300,
        priceStr: precioCOP(1300),
        image: './assets/productos/arepa-alinada.jpg',
        stock: 24,
        tipo: 'simple',
        popular: false,
        description: 'Arepa asada con aliños tradicionales y queso campesino.'
    },
    {
        id: '7',
        name: 'Jugo Hit',
        title: 'Jugo Hit',
        category: 'Bebidas',
        subcategory: 'Frías',
        price: 1000,
        priceStr: precioCOP(1000),
        image: './assets/productos/jugo-hit.jpg',
        stock: 30,
        tipo: 'simple',
        popular: false,
        description: 'Jugo Hit personal bien frío.'
    },
    {
        id: '8',
        name: 'Jugo natural',
        title: 'Jugo natural',
        category: 'Bebidas',
        subcategory: 'Frías',
        price: 3000,
        priceStr: precioCOP(3000),
        image: './assets/productos/jugo-natural.jpg',
        stock: 15,
        tipo: 'bebida',
        popular: false,
        description: 'Jugo de fruta natural preparado al momento.'
    },
    {
        id: '9',
        name: 'Café negro',
        title: 'Café negro',
        category: 'Bebidas',
        subcategory: 'Calientes',
        price: 700,
        priceStr: precioCOP(700),
        image: './assets/productos/cafe-negro.jpg',
        stock: 60,
        tipo: 'bebida',
        popular: true,
        description: 'Café 100% colombiano recién colado.'
    },
    {
        id: '10',
        name: 'Café con leche',
        title: 'Café con leche',
        category: 'Bebidas',
        subcategory: 'Calientes',
        price: 1000,
        priceStr: precioCOP(1000),
        image: './assets/productos/cafe-leche.jpg',
        stock: 45,
        tipo: 'bebida',
        popular: false,
        description: 'Café colombiano con leche espumada.'
    },
    {
        id: '11',
        name: 'Chocolate',
        title: 'Chocolate',
        category: 'Bebidas',
        subcategory: 'Calientes',
        price: 1700,
        priceStr: precioCOP(1700),
        image: './assets/productos/chocolate.jpg',
        stock: 35,
        tipo: 'bebida',
        popular: true,
        description: 'Chocolate caliente espumoso preparado con leche.'
    },
    {
        id: '12',
        name: 'Empanada criolla',
        title: 'Empanada criolla',
        category: 'Fritos',
        subcategory: 'Empanadas',
        price: 2500,
        priceStr: precioCOP(2500),
        image: './assets/img_empanada.jpg',
        stock: 20,
        tipo: 'simple',
        popular: false,
        description: 'Empanada frita rellena de carne, papa criolla y guiso.'
    },
    {
        id: '13',
        name: 'Empanada de pollo',
        title: 'Empanada de pollo',
        category: 'Fritos',
        subcategory: 'Empanadas',
        price: 2500,
        priceStr: precioCOP(2500),
        image: './assets/img_empanada.jpg',
        stock: 20,
        tipo: 'simple',
        popular: false,
        description: 'Empanada dorada rellena de pollo y finas hierbas.'
    },
];

// Fotos de las categorías
const CATEGORY_IMAGES = {
    Arepas: './assets/productos/cat-arepas.jpg',
    Bebidas: './assets/productos/cat-bebidas.jpg',
    Fritos: './assets/productos/cat-fritos.jpg'
};

const CATEGORIES = ['Arepas', 'Bebidas', 'Fritos'];

// Estado global de la aplicación con el patrón observador
const Store = {
    // Pantalla actual activa en la aplicación
    currentScreen: 'home',
    // Categoría seleccionada actualmente para la vista de categorías
    selectedCategory: 'Arepas',
    // Producto actualmente seleccionado para abrir opciones
    selectedProduct: INITIAL_PRODUCTS[0],
    // Modal activo
    activeModal: null,
    // Datos del flujo de pedidos
    deliveryAddress: '',
    customerName: '',
    isDelivery: true,
    searchQuery: '',
    // Usuario con la sesión abierta: personal o cliente, con su nombre y rol
    sesion: null,
    // Mesa del cliente que escaneó el QR: código, número, token, estado y código de acceso
    mesa: null,
    // Datos que el personal consulta al servidor: mesas y pedidos
    personal: { mesas: [], pedidos: [], cargado: false },

    // Lista dinámica de categorías
    categories: [...CATEGORIES],

    // Estado del formulario de "Nuevo Producto"
    newProductForm: {
        category: 'Arepas',
        name: '',
        price: '',
        image: './assets/productos/arepa-queso.jpg',
        iconLabel: 'Icono',
        addons: [],
        includeDropdown: false,
        showCategoryDropdown: false,
        showIconPicker: false
    },

    // Estado del modal de personalización de producto
    productModal: {
        quantity: 1,
        addons: { queso: false, carne: false },
        tipo: 'Aliñada',
        tamano: 'Mediano',
        note: ''
    },

    // Catálogo activo de productos
    products: [...INITIAL_PRODUCTS],

    // Elementos en el carrito de compras
    cartItems: [],

    // Datos estadísticos para la pantalla de Reportes
    reportsFilter: 'Mes',
    reportsStats: {
        'Día': {
            total: '300,000-COP',
            units: '67 productos vendidos',
            topProduct: 'Arepa con queso',
            topUnits: '12 unidades'
        },
        'Semana': {
            total: '1,200,000-COP',
            units: '142 productos vendidos',
            topProduct: 'Arepa con pollo',
            topUnits: '28 unidades'
        },
        'Mes': {
            total: '3,000,000-COP',
            units: '345 productos vendidos',
            topProduct: 'Arepa con queso',
            topUnits: '45 unidades'
        },
        'Año': {
            total: '36,000,000-COP',
            units: '4,120 productos vendidos',
            topProduct: 'Arepa con queso',
            topUnits: '540 unidades'
        }
    },

    // Sistema de Suscripción Reactiva
    listeners: [],
    subscribe(fn) {
        this.listeners.push(fn);
    },

    notify() {
        this.listeners.forEach(fn => fn());
    },

    // Métodos de Cambio de Estado
    // Cambiar la pantalla activa y reiniciar el scroll superior
    setScreen(screen) {
        this.currentScreen = screen;
        this.notify();
        window.scrollTo({ top: 0, behavior: 'instant' });
    },

    // Guardar la sesión que devuelve el servidor al iniciar sesión
    iniciarSesion(usuario, token) {
        this.sesion = usuario;
        try {
            sessionStorage.setItem('comiglori_sesion', JSON.stringify({ usuario, token }));
        } catch {
            // Sin almacenamiento la sesión dura hasta recargar la página
        }
    },

    // Borrar la sesión al salir
    cerrarSesion() {
        this.sesion = null;
        try {
            sessionStorage.removeItem('comiglori_sesion');
        } catch {
            // Nada que borrar
        }
    },

    // Recuperar la sesión guardada al recargar la página; app.js la confirma con el servidor
    cargarSesion() {
        try {
            const guardada = JSON.parse(sessionStorage.getItem('comiglori_sesion'));
            if (guardada && ROLES[guardada.usuario?.rol]) this.sesion = guardada.usuario;
        } catch {
            this.sesion = null;
        }
    },

    // Token de la sesión para las peticiones al servidor
    tokenSesion() {
        try {
            return JSON.parse(sessionStorage.getItem('comiglori_sesion'))?.token || null;
        } catch {
            return null;
        }
    },

    // Guardar la mesa del cliente para no perderla al recargar
    guardarMesa(mesa) {
        this.mesa = mesa;
        try {
            if (mesa) sessionStorage.setItem('comiglori_mesa', JSON.stringify(mesa));
            else sessionStorage.removeItem('comiglori_mesa');
        } catch {
            // Sin almacenamiento la mesa dura hasta recargar la página
        }
        this.notify();
    },

    // Recuperar la mesa guardada
    cargarMesa() {
        try {
            this.mesa = JSON.parse(sessionStorage.getItem('comiglori_mesa'));
        } catch {
            this.mesa = null;
        }
    },

    // El cliente puede pedir si su mesa está abierta o si inició sesión como cliente
    puedePedir() {
        return (this.mesa && this.mesa.estado === 'Aprobada') || (this.sesion && this.sesion.rol === 'Cliente');
    },

    // Abrir o cerrar modal
    setModal(modalName) {
        this.activeModal = modalName;
        if (modalName === 'new_product') {
            if (!this.newProductForm.category && this.categories.length > 0) {
                this.newProductForm.category = this.categories[0];
            }
            this.newProductForm.showCategoryDropdown = false;
            this.newProductForm.showIconPicker = false;
        }
        this.notify();
    },

    // Reiniciar valores del formulario de nuevo producto
    resetNewProductForm() {
        this.newProductForm = {
            category: this.categories[0] || 'Arepas',
            name: '',
            price: '',
            image: './assets/productos/arepa-queso.jpg',
            iconLabel: 'Icono',
            addons: [],
            includeDropdown: false,
            showCategoryDropdown: false,
            showIconPicker: false
        };
        this.notify();
    },

    // Agregar una nueva categoría a la lista
    addCategory(catName) {
        const trimmed = (catName || '').trim();
        if (trimmed && !this.categories.some(c => c.toLowerCase() === trimmed.toLowerCase())) {
            this.categories.push(trimmed);
            this.newProductForm.category = trimmed;
            this.notify();
        }
    },

    // Eliminar una categoría
    removeCategory(catName) {
        if (this.categories.length <= 1) return;
        this.categories = this.categories.filter(c => c.toLowerCase() !== catName.toLowerCase());
        if (this.newProductForm.category.toLowerCase() === catName.toLowerCase()) {
            this.newProductForm.category = this.categories[0] || 'Arepas';
        }
        this.notify();
    },

    // Renombrar una categoría existente
    renameCategory(oldName, newName) {
        const trimmed = (newName || '').trim();
        if (!trimmed) return;
        this.categories = this.categories.map(c => c.toLowerCase() === oldName.toLowerCase() ? trimmed : c);
        this.products.forEach(p => {
            if (p.category.toLowerCase() === oldName.toLowerCase()) {
                p.category = trimmed;
            }
        });
        if (this.newProductForm.category.toLowerCase() === oldName.toLowerCase()) {
            this.newProductForm.category = trimmed;
        }
        this.notify();
    },

    // Abrir el modal de opciones de un producto
    openProductModal(product) {
        this.selectedProduct = product;
        this.productModal = {
            quantity: 1,
            addons: { queso: false, carne: false }, tipo: 'Aliñada', tamano: 'Mediano',
            note: ''
        };
        this.setModal('product_options');
    },

    // Alternar adicional de producto
    toggleProductAddon(addon) {
        if (!this.productModal) {
            this.productModal = {
                quantity: 1,
                addons: { queso: false, carne: false },
                tipo: 'Aliñada',
                tamano: 'Mediano',
                note: ''
            };
        }
        if (this.productModal.addons[addon] !== undefined) {
            this.productModal.addons[addon] = !this.productModal.addons[addon];
            this.notify();
        }
    },

    // Incrementar o decrementar la cantidad en el modal de producto
    updateProductModalQty(delta) {
        if (!this.productModal) {
            this.productModal = {
                quantity: 1,
                addons: { queso: false, carne: false },
                tipo: 'Aliñada',
                tamano: 'Mediano',
                note: ''
            };
        }
        this.productModal.quantity = Math.max(1, this.productModal.quantity + delta);
        this.notify();
    },

    // Reiniciar la cantidad y adicionales en el modal
    resetProductModalQty() {
        if (!this.productModal) {
            this.productModal = {
                quantity: 1,
                addons: { queso: false, carne: false },
                tipo: 'Aliñada',
                tamano: 'Mediano',
                note: ''
            };
        }
        this.productModal.quantity = 1;
        this.productModal.addons = { queso: false, carne: false };
        this.notify();
    },

    // Opciones de "¿Cómo lo quieres?" según el tipo de producto
    TIPOS_AREPA: [{ nombre: 'Aliñada', ajuste: 0 }, { nombre: 'Simple', ajuste: -200 }],
    ANADIDOS: [
        { clave: 'carne', nombre: 'Carne extra', precio: 1000, etiqueta: '+Carne' },
        { clave: 'queso', nombre: 'Queso extra', precio: 500, etiqueta: '+Queso' }
    ],
    TAMANOS: [
        { nombre: 'Pequeño', ajuste: -300 },
        { nombre: 'Mediano', ajuste: 0 },
        { nombre: 'Grande', ajuste: 500 }
    ],

    // Precio unitario y etiquetas del producto con las opciones elegidas
    calcularOpciones(p = this.selectedProduct, m = this.productModal) {
        let precio = p.price;
        const etiquetas = [];
        if (p.tipo === 'arepa') {
            const t = this.TIPOS_AREPA.find(x => x.nombre === m.tipo) || this.TIPOS_AREPA[0];
            precio += t.ajuste;
            if (t.ajuste) etiquetas.push(t.nombre);
            this.ANADIDOS.forEach(a => {
                if (m.addons[a.clave]) {
                    precio += a.precio;
                    etiquetas.push(a.etiqueta);
                }
            });
        } else if (p.tipo === 'bebida') {
            const t = this.TAMANOS.find(x => x.nombre === m.tamano) || this.TAMANOS[1];
            precio += t.ajuste;
            etiquetas.push(t.nombre);
        }
        return { precio, etiquetas };
    },

    setModalOption(campo, valor) {
        if (!this.productModal) return;
        this.productModal[campo] = valor;
        this.notify();
    },

    // Confirmar y agregar producto personalizado al carrito
    confirmAddProductModal() {
        const p = this.selectedProduct;
        if (!p) return;
        const m = this.productModal;
        const { precio, etiquetas } = this.calcularOpciones(p, m);
        const details = (m.note && m.note.trim()) ? m.note.trim() : 'Sin detalles del usuario';
        const opciones = p.tipo === 'arepa'
            ? { tipo: m.tipo, adicionales: Object.keys(m.addons).filter(k => m.addons[k]) }
            : p.tipo === 'bebida' ? { tamano: m.tamano } : {};
        this.cartItems.push({
            id: 'c_' + Date.now(),
            productoId: p.id,
            opciones,
            title: p.title || p.name,
            price: precio,
            priceStr: precioCOP(precio),
            qty: m.quantity,
            tag: etiquetas.join(' ') || null,
            details,
            image: p.image
        });
        this.setModal(null);
    },

    // Modificar cantidad de un artículo en el carrito
    updateCartQty(id, delta) {
        const item = this.cartItems.find(i => i.id === id);
        if (item) {
            item.qty += delta;
            if (item.qty <= 0) {
                this.cartItems = this.cartItems.filter(i => i.id !== id);
            }
            this.notify();
        }
    },

    // Eliminar un producto del carrito
    removeCartItem(id) {
        this.cartItems = this.cartItems.filter(i => i.id !== id);
        this.notify();
    },

    // Inventario: sumar o restar existencias
    ajustarStock(id, delta) {
        const p = this.products.find(x => x.id === id);
        if (p) {
            p.stock = Math.max(0, (p.stock || 0) + delta);
            this.notify();
        }
    }
};

// Botón de regreso de ventas y cocina: el administrador vuelve a perfiles y los demás cierran sesión
function salidaDelPersonal() {
    return Store.sesion && Store.sesion.rol === 'Administrador'
        ? { backAction: 'back-to-profiles', backLabel: 'Volver a perfiles' }
        : { backAction: 'logout', backLabel: 'Cerrar sesión' };
}


// ===== api.js =====


/**
 * Hace una petición a la API y devuelve el JSON, o lanza un error con el mensaje del servidor.
 * Agrega el token de la sesión si existe.
 * @param {string} ruta Ruta después de /api/v1, por ejemplo '/pedidos'
 * @param {object} [opciones] Método y cuerpo de la petición
 * @returns {Promise<object>} Respuesta del servidor
 */
async function llamarApi(ruta, { metodo = 'GET', cuerpo } = {}) {
    const encabezados = { 'Content-Type': 'application/json' };
    const token = Store.tokenSesion();
    if (token) encabezados.Authorization = `Bearer ${token}`;

    let respuesta;
    try {
        respuesta = await fetch(`${API_URL}${ruta}`, {
            method: metodo,
            headers: encabezados,
            body: cuerpo ? JSON.stringify(cuerpo) : undefined
        });
    } catch {
        throw new Error('No se pudo conectar con el servidor. Revisa que esté encendido.');
    }
    let datos = {};
    try {
        datos = await respuesta.json();
    } catch {
        // Respuesta sin cuerpo JSON
    }
    if (!respuesta.ok) {
        const error = new Error(datos.mensaje || 'Ocurrió un error, intenta de nuevo');
        error.estado = respuesta.status;
        throw error;
    }
    return datos;
}

/**
 * Inicia sesión con correo y contraseña.
 * @param {string} email Correo del usuario
 * @param {string} password Contraseña escrita por el usuario
 * @returns {Promise<{token: string, usuario: object}>} Sesión del usuario
 */
function iniciarSesion(email, password) {
    return llamarApi('/auth/login', { metodo: 'POST', cuerpo: { email, password } });
}

/**
 * Crea una cuenta de cliente y devuelve la sesión ya iniciada.
 * @param {object} datos Nombres, apellidos, email, telefono y password
 * @returns {Promise<{token: string, usuario: object}>} Sesión del cliente
 */
function registrarCliente(datos) {
    return llamarApi('/auth/registro', { metodo: 'POST', cuerpo: datos });
}

/**
 * Confirma con el servidor que el token guardado sigue siendo válido.
 * @returns {Promise<object>} Datos del usuario
 */
function consultarPerfil() {
    return llamarApi('/auth/perfil');
}

/**
 * Pide la apertura de la mesa del QR escaneado.
 * @param {string} codigo Código de 12 caracteres del QR
 * @returns {Promise<object>} Número de mesa, estado y token si se creó la solicitud
 */
function solicitarMesa(codigo) {
    return llamarApi(`/mesas/${codigo}/solicitud`, { metodo: 'POST' });
}

/**
 * Consulta el estado de la solicitud o de la mesa abierta.
 * @param {string} token Token temporal de la mesa
 * @returns {Promise<object>} Número, estado y código de acceso si está aprobada
 */
function consultarAtencion(token) {
    return llamarApi(`/mesas/atencion/${token}`);
}

/**
 * Se une a una mesa ocupada con el código de 4 dígitos.
 * @param {string} codigo Código del QR
 * @param {string} codigoAcceso Los 4 dígitos que tiene el acompañante
 * @returns {Promise<object>} Token de la mesa
 */
function unirseAMesa(codigo, codigoAcceso) {
    return llamarApi(`/mesas/${codigo}/unirse`, { metodo: 'POST', cuerpo: { codigoAcceso } });
}

/**
 * Envía el pedido del carrito.
 * @param {object} pedido Líneas, tipo, dirección, nombre y token de mesa si aplica
 * @returns {Promise<object>} Número y total del pedido
 */
function enviarPedido(pedido) {
    return llamarApi('/pedidos', { metodo: 'POST', cuerpo: pedido });
}

/**
 * Lista las mesas con su estado, para Ventas.
 * @returns {Promise<{mesas: object[]}>} Mesas del restaurante
 */
function listarMesas() {
    return llamarApi('/mesas');
}

/**
 * Ejecuta una acción de Ventas sobre una mesa.
 * @param {number} numero Número de la mesa
 * @param {'aprobar'|'rechazar'|'liberar'|'bloquear'} accion Acción a realizar
 * @param {object} [cuerpo] Datos extra, por ejemplo { bloquear: false }
 * @returns {Promise<object>} Mensaje del servidor
 */
function accionMesa(numero, accion, cuerpo) {
    return llamarApi(`/mesas/${numero}/${accion}`, { metodo: 'POST', cuerpo });
}

/**
 * Lista los pedidos de uno o varios estados.
 * @param {string[]} estados Estados a consultar
 * @returns {Promise<{pedidos: object[]}>} Pedidos con sus líneas
 */
function listarPedidos(estados) {
    return llamarApi(`/pedidos?estado=${encodeURIComponent(estados.join(','))}`);
}

/**
 * Cambia el estado de un pedido.
 * @param {number} id Número del pedido
 * @param {'aceptar'|'rechazar'|'listo'|'entregar'} accion Acción a realizar
 * @returns {Promise<object>} Mensaje del servidor
 */
function cambiarEstadoPedido(id, accion) {
    return llamarApi(`/pedidos/${id}/estado`, { metodo: 'PATCH', cuerpo: { accion } });
}


// ===== components/uiComponents.js =====




// Componentes reutilizables de la interfaz de Comiglori
const UI = {
    // Encabezado con botón de regreso: naranja para el cliente, negro para el personal
    Header({ title, backAction, backLabel = 'Volver', variant = 'admin' }) {
        if (variant === 'client') {
            return `
                <header class="w-full bg-[#EE5622] px-4 pt-4 pb-4 flex items-center shadow-md z-20">
                    <button type="button" data-action="${backAction}" aria-label="${backLabel}" title="Volver"
                        class="w-[36px] h-[36px] rounded-full bg-black flex items-center justify-center text-white
                            active:scale-90 transition-transform cursor-pointer shadow-sm mr-3">
                        ${Icons.arrowLeft('w-5 h-5', 3)}
                    </button>
                    <h1 class="font-bagel text-white text-[28px] tracking-wide leading-none pt-0.5
                        capitalize">${esc(title)}</h1>
                </header>
            `;
        }
        return `
            <header class="w-full bg-black px-4 py-4 flex items-center z-20 lg:w-auto lg:mx-3 lg:mt-3 lg:rounded-full
                lg:px-6 lg:py-3 lg:shadow-xl">
                <button type="button" data-action="${backAction}" aria-label="${backLabel}" title="Volver"
                    class="w-[36px] h-[36px] lg:w-[64px] lg:h-[64px] lg:mr-6 lg:[&>svg]:w-11 lg:[&>svg]:h-11
                        rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors
                        mr-2 cursor-pointer active:scale-90">
                    ${Icons.arrowLeft('w-6 h-6', 2.5)}
                </button>
                <h1 class="font-bagel text-white text-[24px] tracking-wide leading-none
                    lg:text-[44px]">${esc(title)}</h1>
            </header>
        `;
    },

    // Marco de las pantallas del personal: encabezado negro y fondo de patrón
    AdminLayout({
        title,
        backAction,
        backLabel,
        content,
        outerClass = 'flex-1 overflow-y-auto',
        contentClass = 'items-stretch justify-start pt-8 pb-16'
    }) {
        return `
            <div class="w-full min-h-screen flex flex-col bg-black fondo-retro-lg select-none">
                ${title ? UI.Header({ title, backAction, backLabel }) : ''}
                ${retroPatternBg(content, outerClass, contentClass)}
            </div>
        `;
    },

    // Título de sección en cápsula negra
    SectionTitle({ text, subtitle = '' }) {
        return `
            <div class="w-fit bg-black rounded-full border-[2px] border-black px-6 py-2 lg:px-8 lg:py-3 shadow-lg">
                <h2 class="font-bagel text-white text-[20px] lg:text-[28px] tracking-wide leading-none">${text}</h2>
                ${subtitle ? `<p class="font-poppins text-[#EE5622] text-[13px] lg:text-[15px] font-medium leading-tight
                    mt-1">${subtitle}</p>` : ''}
            </div>
        `;
    },

    // Botón principal en forma de píldora
    Button({ label, variant = 'orange', size = 'lg', attrs = '', disabled = false, extraClasses = '' }) {
        const colores = {
            orange: 'bg-[#EE5622] hover:bg-[#d94716]',
            burgundy: 'bg-[#581E19] hover:bg-[#451612]',
            dark: 'bg-[#3B1513] hover:bg-[#2d100e]'
        };
        const tamanos = {
            lg: 'h-[54px] lg:h-[78px] rounded-full border-[2.5px] font-bagel text-[20px] lg:text-[30px] ' +
                'tracking-wide shadow-xl',
            md: 'h-[36px] lg:h-[42px] rounded-[12px] border-[2px] font-bagel text-[14px] tracking-wide ' +
                'shadow-[0_3px_6px_rgba(0,0,0,0.35)]',
            sm: 'h-[38px] lg:h-[52px] rounded-full border-[2px] font-poppins font-bold text-[11.5px] lg:text-[16px] ' +
                'tracking-tight shadow-md'
        };
        return `
            <button type="button" ${attrs} ${disabled ? 'disabled' : ''}
                class="${colores[variant]} ${tamanos[size]} text-white border-black flex items-center justify-center
                    leading-none transition-transform active:scale-95 cursor-pointer
                    ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${extraClasses}">
                ${label}
            </button>
        `;
    },

    // Campo de búsqueda del menú
    SearchBar({ id, value = '', placeholder = 'Buscar' }) {
        return `
            <label for="${id}" class="flex-1 h-[54px] bg-[#EFECE8] rounded-full border border-[#E2DDD7] px-4 flex
                items-center shadow-sm">
                <span class="mr-3 flex-shrink-0">${Icons.searchOrange('w-7 h-7')}</span>
                <input id="${id}" type="text" placeholder="${placeholder}" value="${esc(value)}"
                    aria-label="Buscar productos"
                    class="w-full bg-transparent font-bagel text-[20px] text-black placeholder-[#D6CCC2]
                        focus:outline-none tracking-wide pt-0.5" />
            </label>
        `;
    },

    // Botón de categoría con su imagen
    CategoryItem({ name, image = '', active = false, dimInactive = false }) {
        const borde = active
            ? 'shadow-brutal-sm scale-105'
            : `${dimInactive ? 'opacity-85 group-hover:opacity-100' : ''} ` +
                'group-hover:shadow-brutal-sm group-hover:scale-105';
        const icono = image
            ? `<img src="${image}" alt="" class="w-full h-full object-cover rounded-[17px]">`
            : Icons.getCategoryIcon(name, 'w-[32px] h-[32px]');
        return `
            <button type="button" data-select-category="${esc(name)}"
                class="flex flex-col items-center justify-center cursor-pointer select-none group flex-shrink-0
                    w-[74px]">
                <span class="w-[58px] h-[58px] bg-[#EE5622] rounded-[20px] border-[2.5px] border-black ${borde} flex
                    items-center justify-center overflow-hidden transition-all duration-150 active:scale-95">
                    ${icono}
                </span>
                <span class="font-poppins text-[15px] ${active ? 'font-bold' : 'font-medium'} text-black mt-2
                    text-center capitalize truncate max-w-[78px] tracking-tight">
                    ${esc(name)}
                </span>
            </button>
        `;
    },

    // Tarjeta de producto del menú
    ProductCard({ product }) {
        return `
            <button type="button" data-product-id="${product.id}"
                class="product-card w-full text-left bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-2.5 flex
                    flex-col justify-between shadow-brutal-sm cursor-pointer select-none card-press hover:bg-[#FFE7DF]
                    transition-all">
                <span class="block w-full h-[105px] sm:h-[120px] bg-white rounded-[16px] overflow-hidden flex-shrink-0
                    border border-black/10">
                    <img src="${product.image}" alt="${esc(product.title)}" class="w-full h-full
                        object-cover" loading="lazy" />
                </span>
                <span class="block px-1 pt-2.5 pb-1">
                    <span class="block font-poppins font-bold text-black text-[14.5px] leading-tight
                        truncate">${esc(product.title)}</span>
                    <span class="block font-poppins text-[#EE5622] text-[13.5px] font-bold mt-1
                        leading-none">${product.priceStr}</span>
                </span>
            </button>
        `;
    },

    // Etiqueta de adicional
    Tag({ text }) {
        return `
            <span class="inline-flex items-center justify-center h-[22px] bg-[#D8491D] text-white text-[11.5px]
                font-poppins font-bold px-3 rounded-full flex-shrink-0">${esc(text)}</span>
        `;
    },

    // Selector de cantidad de un ítem del carrito
    QuantitySelector({ itemId, qty }) {
        const circulo = 'w-[26px] h-[26px] bg-[#E85D36] text-white rounded-full flex items-center justify-center ' +
            'font-bold text-[15px] hover:brightness-105 active:scale-90 transition-all cursor-pointer';
        return `
            <div class="inline-flex items-center gap-1.5 h-[40px] bg-[#EFECE8] border border-black/25 rounded-full px-2
                py-1 select-none">
                <button type="button" data-cart-remove="${itemId}"
                    class="h-[30px] bg-[#581E19] text-white text-[12px] font-poppins font-medium px-3.5 rounded-full
                        hover:brightness-110 active:scale-95 transition-all cursor-pointer">
                    Devolver todo
                </button>
                <button type="button" data-cart-qty-dec="${itemId}" class="${circulo}"
                    aria-label="Disminuir cantidad">-</button>
                <span class="h-[28px] bg-[#E85D36] text-white text-[12px] font-poppins font-medium px-3 rounded-full
                    flex items-center justify-center">Cantidad: ${qty}</span>
                <button type="button" data-cart-qty-inc="${itemId}" class="${circulo}"
                    aria-label="Aumentar cantidad">+</button>
            </div>
        `;
    },

    // Tarjeta de un producto dentro del carrito
    CartItemCard({ item }) {
        return `
            <article data-cart-item-id="${item.id}"
                class="w-full bg-[#FCFBF9] rounded-[24px] border-[2px] border-black p-3.5 shadow-brutal-sm flex flex-col
                    gap-2.5 select-none">
                <div class="flex items-center gap-3.5">
                    <div class="w-[74px] h-[74px] rounded-[20px] overflow-hidden bg-white border border-black/10
                        flex-shrink-0 shadow-inner">
                        <img src="${item.image}" alt="${esc(item.title)}" class="w-full h-full object-cover" />
                    </div>
                    <div class="flex flex-col flex-1">
                        <h3 class="font-poppins font-bold text-black text-[16px] leading-tight
                            truncate">${esc(item.title)}</h3>
                        <span class="font-poppins text-[#EE5622] text-[13px] font-bold mt-1
                            leading-none">${item.priceStr}</span>
                    </div>
                </div>
                <div class="flex items-center gap-2 px-0.5">
                    ${item.tag ? UI.Tag({ text: item.tag }) : ''}
                    <span class="font-poppins text-[13px] text-[#8E8E8E] leading-none
                        truncate">${esc(item.details || 'Sin detalles del usuario')}</span>
                </div>
                <div class="flex justify-end pt-0.5">
                    ${UI.QuantitySelector({ itemId: item.id, qty: item.qty })}
                </div>
            </article>
        `;
    },

    // Tarjeta de perfil con avatar
    ProfileCard({ title, image, attrs = '', compact = false }) {
        const etiqueta = attrs ? 'button' : 'div';
        const medidas = compact
            ? 'w-[150px] lg:w-[250px] h-[170px] lg:h-[270px] rounded-[32px] lg:rounded-[48px]'
            : 'w-[201px] h-[182px] lg:w-[330px] lg:h-[300px] rounded-[41px] lg:rounded-[56px] cursor-pointer ' +
                'card-press hover:bg-[#FFE7DF] hover:scale-105';
        return `
            <${etiqueta} ${attrs ? `type="button" ${attrs}` : ''}
                class="${medidas} bg-[#F3DDD5] border-[2.5px] lg:border-[5px] border-black flex flex-col items-center
                    justify-center shadow-xl transition-all select-none">
                <span class="w-[72px] h-[72px] lg:w-[120px] lg:h-[120px] flex items-center justify-center
                    flex-shrink-0">
                    <img src="${image}" alt="" class="w-full h-full object-contain pointer-events-none" />
                </span>
                <span class="font-bagel text-black
                    ${compact ? 'text-[17px] lg:text-[28px]' : 'text-[22px] lg:text-[34px]'} mt-3 lg:mt-5 leading-tight
                    text-center">${title}</span>
            </${etiqueta}>
        `;
    },

    // Líneas de un pedido: producto, cantidad, opciones y nota
    LineasPedido({ lineas }) {
        return `
            <ul class="flex flex-col gap-1.5">
                ${lineas.map(l => `
                    <li class="font-poppins text-[14px] lg:text-[16px] text-black leading-snug">
                        <span class="font-bold">${l.cantidad} x ${esc(l.nombre_producto)}</span>
                        ${l.opciones ? `<span class="block text-[12.5px] text-[#555]">${esc(l.opciones)}</span>` : ''}
                        ${l.nota ? `<span class="block text-[12.5px] text-[#B23A12]">Nota: ${esc(l.nota)}</span>` : ''}
                    </li>
                `).join('')}
            </ul>
        `;
    },

    // Tarjeta de pedido para Ventas: aceptar, rechazar o entregar
    SalesOrderCard({ order }) {
        const destino = order.tipo_pedido === 'Mesa'
            ? `Mesa ${order.mesa}`
            : order.tipo_pedido === 'Domicilio' ? `Domicilio: ${esc(order.direccion_entrega)}` : 'Para recoger';
        const hora = new Date(order.fecha).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' });
        const acciones = order.estado === 'Pendiente'
            ? `${UI.Button({
                label: 'Aceptar',
                size: 'md',
                attrs: `data-pedido-accion="aceptar" data-pedido-id="${order.id_pedido}"`,
                extraClasses: 'flex-1'
            })}
               ${UI.Button({
                   label: 'Rechazar',
                   variant: 'dark',
                   size: 'md',
                   attrs: `data-pedido-accion="rechazar" data-pedido-id="${order.id_pedido}"`,
                   extraClasses: 'flex-1'
               })}`
            : UI.Button({
                label: 'Entregado',
                variant: 'burgundy',
                size: 'md',
                attrs: `data-pedido-accion="entregar" data-pedido-id="${order.id_pedido}"`,
                extraClasses: 'flex-1'
            });
        return `
            <article data-sales-order-id="${order.id_pedido}"
                class="w-[290px] lg:w-[360px] bg-[#EFE9E7] rounded-[28px] border-[2.5px] border-black p-4
                    shadow-[0_8px_20px_rgba(0,0,0,0.35)] flex flex-col gap-3 select-none flex-shrink-0 snap-start">
                <header class="flex items-start justify-between gap-2">
                    <div>
                        <h3 class="font-bagel text-black text-[20px] lg:text-[24px]
                            leading-tight">Pedido ${order.id_pedido}</h3>
                        <p class="font-poppins text-[14px] text-black">${esc(order.nombre_cliente)} · ${hora}</p>
                    </div>
                    ${UI.Tag({ text: order.estado === 'Listo' ? 'Listo' : order.tipo_pedido })}
                </header>
                <p class="font-poppins font-bold text-[15px] text-[#EE5622]">${destino}</p>
                ${UI.LineasPedido({ lineas: order.lineas })}
                <p class="font-poppins font-bold text-[16px] text-black">Total: ${precioCOP(order.total)}</p>
                <div class="flex gap-2">${acciones}</div>
            </article>
        `;
    },

    // Tarjeta de comanda en cocina con su botón de listo
    KitchenCard({ order }) {
        const destino = order.tipo_pedido === 'Mesa' ? `Mesa ${order.mesa}` : order.tipo_pedido;
        return `
            <article data-kitchen-order-id="${order.id_pedido}"
                class="w-[260px] lg:w-[320px] bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-4
                    shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col gap-3 flex-shrink-0 select-none snap-start">
                <header class="flex items-center justify-between">
                    <h3 class="font-bagel text-black text-[20px] lg:text-[24px]
                        leading-tight">Pedido ${order.id_pedido}</h3>
                    ${UI.Tag({ text: destino })}
                </header>
                ${UI.LineasPedido({ lineas: order.lineas })}
                ${UI.Button({
                    label: 'Marcar listo',
                    size: 'md',
                    attrs: `data-pedido-accion="listo" data-pedido-id="${order.id_pedido}"`,
                    extraClasses: 'w-full'
                })}
            </article>
        `;
    },

    // Tarjeta de mesa para Ventas según su estado
    MesaCard({ mesa }) {
        const colores = {
            Libre: 'bg-[#EFE9E7]',
            Solicitada: 'bg-[#FFD8C7]',
            Ocupada: 'bg-[#F3DDD5]',
            Bloqueada: 'bg-[#BDBDBD]'
        };
        const boton = (label, accion, variant = 'orange') =>
            UI.Button({
                label,
                variant,
                size: 'sm',
                attrs: `data-mesa-accion="${accion}" data-mesa-numero="${mesa.numero}"`,
                extraClasses: 'w-full'
            });
        let acciones = '';
        if (mesa.estado === 'Solicitada') {
            acciones = boton('Aprobar', 'aprobar') + boton('Rechazar', 'rechazar', 'dark');
        }
        if (mesa.estado === 'Ocupada') {
            acciones = boton('Liberar mesa', 'liberar', 'burgundy') + boton('Bloquear', 'bloquear', 'dark');
        }
        if (mesa.estado === 'Libre') acciones = boton('Bloquear', 'bloquear', 'dark');
        if (mesa.estado === 'Bloqueada') acciones = boton('Desbloquear', 'desbloquear');
        return `
            <article class="w-[150px] lg:w-[190px] ${colores[mesa.estado]} rounded-[22px] border-[2.5px] border-black
                p-3 flex flex-col gap-2 shadow-md select-none flex-shrink-0">
                <h3 class="font-bagel text-black text-[22px] leading-none">Mesa ${mesa.numero}</h3>
                <p class="font-poppins font-semibold text-[13px]
                    text-black">${mesa.estado === 'Solicitada' ? 'Quiere pedir' : mesa.estado}</p>
                ${mesa.estado === 'Ocupada' ? `<p class="font-poppins text-[12px]
                    text-black">Código: <strong>${esc(mesa.codigo_acceso)}</strong></p>` : ''}
                ${acciones}
            </article>
        `;
    },

    // Botón flotante para escanear el QR de la mesa
    BotonEscanear() {
        return `
            <button type="button" id="btn-abrir-escaner" aria-label="Escanear el QR de tu mesa"
                class="fixed bottom-[104px] right-5 z-40 w-[62px] h-[62px] rounded-full bg-black text-white
                    border-[2.5px] border-white shadow-brutal flex flex-col items-center justify-center gap-0.5
                    active:scale-90 transition-transform cursor-pointer">
                ${Icons.qr('w-7 h-7')}
                <span class="font-poppins font-bold text-[9px] leading-none">MESA</span>
            </button>
        `;
    },

    // Aviso de la mesa del cliente en el menú
    AvisoMesa({ mesa }) {
        if (!mesa) return '';
        const texto = mesa.estado === 'Aprobada'
            ? `Pedido para la mesa ${mesa.numero} · código para tus acompañantes: ` +
                `<strong>${mesa.codigoAcceso}</strong>`
            : `Mesa ${mesa.numero}: esperando que Ventas abra tu mesa`;
        return `
            <p role="status" class="w-full max-w-2xl mx-auto px-4 mb-2">
                <span class="block bg-black text-white font-poppins text-[13px] rounded-full px-4 py-2
                    text-center">${texto}</span>
            </p>
        `;
    },

    // Tarjeta de producto en el inventario, con control de existencias
    InventoryCard({ product, deleteMode = false, stockCritico }) {
        const critico = (product.stock ?? 0) <= stockCritico;
        const mas = 'w-[22px] h-[22px] rounded-full bg-[#EE5622] border border-white text-white text-[13px] ' +
            'font-bold leading-none flex items-center justify-center active:scale-90';
        return `
            <article data-inventory-prod-id="${product.id}"
                class="w-full max-w-[200px] lg:max-w-[240px] bg-[#EFE9E7] rounded-[18px] border-[2.5px] border-black
                    overflow-hidden shadow-md relative flex flex-col select-none">
                <div class="w-full h-[100px] lg:h-[130px] bg-white border-b border-black/10 overflow-hidden
                    flex-shrink-0">
                    <img src="${product.image}" alt="${esc(product.title)}" class="w-full h-full object-cover" />
                </div>
                <div class="p-2.5 flex flex-col justify-between flex-1 relative">
                    <h3 class="text-[14px] lg:text-[16px] font-bold font-poppins text-black truncate
                        leading-snug">${esc(product.title)}</h3>
                    <p class="text-[12.5px] lg:text-[14px] font-bold font-poppins text-[#EE5622] mt-0.5
                        leading-none">${product.priceStr}</p>
                    <div class="mt-2 self-start inline-flex items-center gap-1.5 rounded-full border-[1.5px]
                        border-white px-1 py-0.5 ${critico ? 'bg-[#DC2626]' : 'bg-black'}"
                            title="${critico ? 'Stock crítico' : 'Existencias'}">
                        <button type="button" data-stock-id="${product.id}" data-stock-delta="-1" class="${mas}"
                            aria-label="Restar una unidad">−</button>
                        <span class="font-poppins font-semibold text-white text-[11.5px]
                            whitespace-nowrap">Stock: ${product.stock ?? 0}</span>
                        <button type="button" data-stock-id="${product.id}" data-stock-delta="1" class="${mas}"
                            aria-label="Sumar una unidad">+</button>
                    </div>
                    ${deleteMode ? `
                        <button type="button" data-delete-product-id="${product.id}" title="Eliminar producto"
                            class="absolute bottom-2 right-2 w-[30px] h-[26px] bg-[#581E19] hover:bg-[#431612]
                                text-white rounded-[8px] border-[1.5px] border-black flex items-center justify-center
                                cursor-pointer transition-transform active:scale-90 shadow-sm z-10">
                            <span class="text-[18px] font-bold font-poppins leading-none mb-0.5">-</span>
                        </button>
                    ` : ''}
                </div>
            </article>
        `;
    },

    // Tarjeta de cifra para los reportes
    StatCard({ label, value, detail, valueFont = 'bagel' }) {
        const fuente = valueFont === 'bagel'
            ? 'font-bagel text-[18px] sm:text-[20px] lg:text-[32px]'
            : 'font-poppins font-bold text-[13px] sm:text-[14px] lg:text-[17px]';
        return `
            <div class="min-h-[135px] lg:min-h-[190px] bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-4
                lg:p-6 shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col justify-start select-none">
                <span class="font-bagel text-black text-[14px] lg:text-[18px] leading-tight">${label}</span>
                <span class="${fuente} text-black mt-1 leading-tight">${value}</span>
                <span class="font-poppins text-black text-[12px] sm:text-[13px] lg:text-[16px] mt-1 font-normal
                    leading-tight">${detail}</span>
            </div>
        `;
    },

    // Menú desplegable para elegir una opción
    Dropdown({ id, options, selected, open = false, optionAttr }) {
        return `
            <div class="relative">
                <button type="button" id="${id}" aria-expanded="${open}"
                    class="w-[220px] h-[44px] bg-white rounded-full border-[2px] border-black px-2 flex items-center
                        justify-between shadow-md cursor-pointer select-none transition-transform active:scale-95">
                    <span class="flex-1 h-[32px] bg-[#581E19] hover:bg-[#451612] rounded-full flex items-center
                        justify-center px-4 transition-colors font-poppins font-bold text-white text-[13px]
                            leading-none">${selected}</span>
                    <span class="text-black ml-2 mr-1 transition-transform
                        ${open ? 'rotate-180' : ''}">${Icons.chevronDown('w-5 h-5')}</span>
                </button>
                ${open ? `
                    <div class="absolute top-[48px] left-0 w-[220px] bg-white rounded-[18px] border-[2px] border-black
                        shadow-xl py-1 z-30 overflow-hidden">
                        ${options.map(opt => `
                            <button type="button" ${optionAttr}="${opt}"
                                class="w-full px-4 py-2 text-left font-poppins text-[13px] font-bold transition-colors
                                    cursor-pointer flex items-center justify-between
                                    ${selected === opt ? 'bg-[#581E19] text-white' : 'text-black hover:bg-black/5'}">
                                <span>${opt}</span>
                                ${selected === opt ? Icons.check('w-3.5 h-3.5') : ''}
                            </button>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    },

    // Casilla de verificación personalizada
    Checkbox({ checked = false, label = '', extraAttributes = '' }) {
        return `
            <button type="button" ${extraAttributes} role="checkbox" aria-checked="${checked}"
                data-checked="${checked}" class="custom-checkbox-wrapper inline-flex items-center gap-2.5 text-left
                    cursor-pointer select-none group">
                <span class="check-icon-container block transition-transform duration-150 group-active:scale-90
                    flex-shrink-0">
                    ${checked
                        ? Icons.checkboxChecked('w-[26px] h-[26px]')
                        : Icons.checkboxUnchecked('w-[26px] h-[26px]')}
                </span>
                ${label ? `<span class="font-poppins text-[15px] font-medium text-black
                    leading-snug">${label}</span>` : ''}
            </button>
        `;
    }
};


// ===== components/floatingNav.js =====


// Barra de navegación flotante inferior
function floatingNav(activeTab = 'home', cartCount = 1, isEmbedded = false) {
    const isHome = activeTab === 'home';
    const isCart = activeTab === 'cart';

    const content = `
        <div class="w-[280px] h-[64px] bg-[#EFE9E7] rounded-full p-1.5 flex items-center justify-between border-[2.5px]
            border-black shadow-brutal select-none">
            <button
                type="button"
                data-nav="home"
                class="flex-1 h-full rounded-full flex flex-col items-center justify-center cursor-pointer
                    transition-all duration-150 ${
                    isHome
                        ? 'bg-[#EE5622] text-white shadow-sm'
                        : 'text-[#3A3A3A] hover:text-black'
                }"
                aria-label="Inicio"
            >
                ${Icons.homeHouse('w-6 h-5', isHome ? '#FFFFFF' : '#3A3A3A')}
                <span class="font-poppins font-bold text-[10.5px] mt-0.5 leading-none">HOME</span>
            </button>

            <button
                type="button"
                data-nav="cart"
                class="relative flex-1 h-full rounded-full flex flex-col items-center justify-center cursor-pointer
                    transition-all duration-150 ${
                    isCart
                        ? 'bg-[#EE5622] text-white shadow-sm'
                        : 'text-[#3A3A3A] hover:text-black'
                }"
                aria-label="Carrito de compras"
            >
                ${Icons.cartShopping('w-6 h-5', isCart ? '#FFFFFF' : '#3A3A3A')}
                <span class="font-poppins font-bold text-[10.5px] mt-0.5 leading-none">CARRITO</span>
                ${
                    cartCount > 0
                        ? `<span class="absolute top-1 right-3 bg-[#EE5622] text-white text-[10px] font-bold
                            min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center border-[1.5px]
                            border-black leading-none ${isCart ? 'bg-black text-white border-white' : ''}">
                                ${cartCount}
                            </span>`
                        : ''
                }
            </button>
        </div>
    `;

    if (isEmbedded) {
        return content;
    }

    return `
        <nav class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-auto pointer-events-auto transition-transform">
            ${content}
        </nav>
    `;
}


// ===== components/modals.js =====




// Renderizador de ventanas modales y diálogos flotantes
function renderModals() {
    if (!Store.activeModal) return '';

    // Marco común de los avisos de mesa y pedido
    const ventana = (contenido) => `
        <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4
            select-none" role="dialog" aria-modal="true">
            <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                aria-label="Cerrar" data-modal-close="true"></button>
            <div class="relative w-full max-w-[360px] bg-[#F7F7F7] rounded-[32px] border-[2.5px] border-black p-6
                shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col gap-4 z-10">
                ${contenido}
            </div>
        </div>
    `;
    const titulo = (texto) => `
        <h2 class="font-poppins font-extrabold text-black text-[24px] tracking-tight leading-tight">${texto}</h2>
        <div class="w-[150px] h-[5px] bg-[#EE5622] rounded-full -mt-2"></div>
    `;
    const parrafo = (texto) => `<p class="font-poppins text-[15px] text-black leading-snug">${texto}</p>`;

    // Para pedir hace falta una mesa abierta o una cuenta de cliente
    if (Store.activeModal === 'pedir_requisito') {
        return ventana(`
            ${titulo('¿Cómo quieres pedir?')}
            ${parrafo('Puedes ver el menú sin registrarte. Para enviar el pedido elige una opción:')}
            ${UI.Button({
                label: 'Estoy en el restaurante: escanear mi mesa',
                size: 'sm',
                attrs: 'data-abrir-escaner="true"',
                extraClasses: 'w-full px-4 py-3 h-auto'
            })}
            ${UI.Button({
                label: 'Pedir a domicilio o para recoger',
                variant: 'burgundy',
                size: 'sm',
                attrs: 'data-nav="cliente_auth"',
                extraClasses: 'w-full px-4 py-3 h-auto'
            })}
        `);
    }

    // Cámara para leer el QR de la mesa
    if (Store.activeModal === 'escanear_qr') {
        return ventana(`
            ${titulo('Escanea el QR de tu mesa')}
            <div id="lector-qr" class="w-full aspect-square bg-black rounded-[20px] overflow-hidden"></div>
            <p id="escaner-error" role="alert" class="hidden font-poppins text-[13px] text-[#B23A12] font-semibold"></p>
            ${UI.Button({
                label: 'Cancelar',
                variant: 'dark',
                size: 'sm',
                attrs: 'data-cerrar-escaner="true"',
                extraClasses: 'w-full'
            })}
        `);
    }

    // Estado de la mesa del cliente después de escanear
    if (Store.activeModal === 'mesa_estado' && Store.mesa) {
        const m = Store.mesa;
        const campoCodigo = `
            <form class="flex gap-2" onsubmit="return false">
                <label for="input-codigo-mesa" class="sr-only">Código de 4 dígitos</label>
                <input id="input-codigo-mesa" type="text" inputmode="numeric" maxlength="4" placeholder="0000"
                    class="flex-1 h-[50px] bg-white rounded-[16px] border-[2.5px] border-black px-4 font-bagel
                        text-[24px] tracking-[0.4em] text-center focus:outline-none focus:border-[#EE5622]" />
                ${UI.Button({ label: 'Unirme', size: 'sm', attrs: 'id="btn-unirse-mesa"', extraClasses: 'px-5' })}
            </form>
            <p id="mesa-error" role="alert" class="hidden font-poppins text-[13px] text-[#B23A12] font-semibold"></p>
        `;
        const estados = {
            Pendiente: `
                ${titulo(`Mesa ${m.numero}`)}
                ${parrafo(
                    'Le avisamos a Ventas que llegaste. En cuanto abran tu mesa podrás pedir. ' +
                    'Mientras tanto puedes mirar el menú.'
                )}
                <p class="font-poppins font-bold text-[14px] text-[#EE5622]
                    animate-pulse" role="status">Esperando aprobación...</p>
                ${UI.Button({
                    label: 'Ver el menú mientras espero',
                    size: 'sm',
                    attrs: 'data-modal-close="true"',
                    extraClasses: 'w-full'
                })}
            `,
            Aprobada: `
                ${titulo(`Mesa ${m.numero} abierta`)}
                ${parrafo(
                    'Ya puedes pedir desde tu celular. Si tus acompañantes también quieren pedir, ' +
                    'compárteles este código:'
                )}
                <p class="font-bagel text-[40px] text-center tracking-[0.3em] text-black">${m.codigoAcceso}</p>
                ${UI.Button({
                    label: 'Ver el menú',
                    size: 'sm',
                    attrs: 'data-modal-close="true"',
                    extraClasses: 'w-full'
                })}
            `,
            Unirse: `
                ${titulo(`Mesa ${m.numero}`)}
                ${parrafo(esc(
                    m.mensaje || 'Esta mesa ya está abierta. ' +
                        'Escribe el código de 4 dígitos que tiene tu acompañante.'
                ))}
                ${campoCodigo}
            `,
            Cerrada: `
                ${titulo('Tu mesa se cerró')}
                ${parrafo(esc(
                    m.mensaje || 'La atención de esta mesa terminó. ' +
                        'Si sigues en el restaurante, escanea de nuevo el QR.'
                ))}
                ${UI.Button({
                    label: 'Entendido',
                    size: 'sm',
                    attrs: 'data-olvidar-mesa="true"',
                    extraClasses: 'w-full'
                })}
            `
        };
        return ventana(estados[m.estado] || estados.Cerrada);
    }

    // Modal 1: personalización de producto
    if (Store.activeModal === 'product_options') {
        const p = Store.selectedProduct || Store.products[0];
        const state = Store.productModal || {
            quantity: 1,
            addons: { queso: false, carne: false },
            tipo: 'Aliñada',
            tamano: 'Mediano',
            note: ''
        };
        const { precio, etiquetas } = Store.calcularOpciones(p, state);
        const totalFormatted = `${(precio * state.quantity).toLocaleString('en-US')} COP`;
        const chip = (activo) => 'h-[34px] px-4 rounded-full border-[2px] border-black font-poppins font-semibold ' +
            'text-[13px] cursor-pointer transition-all active:scale-95 ' +
            (activo ? 'bg-[#EE5622] text-white' : 'bg-white text-black');

        return `
            <div id="modal-product-options-overlay" class="fixed inset-0 bg-black/60 z-50 flex items-center
                justify-center p-4 select-none">
                <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                    aria-label="Cerrar" data-modal-close="true"></button>
                <div class="relative w-full max-w-[362px] max-h-[92vh] overflow-y-auto no-scrollbar bg-[#EFE9E7]
                    rounded-[28px] border-[2px] border-black p-5 pt-6 pb-5 shadow-2xl flex flex-col z-10">

                    <h2 class="font-poppins font-bold text-[25px] text-[#EE5622] leading-tight
                        mb-1">¿Cómo lo quieres?</h2>
                    <p class="font-poppins font-semibold text-[15px] text-black mb-2.5">${esc(p.title)}</p>

                    <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Ahora tienes:</h3>
                    <div class="flex flex-wrap items-center gap-1.5 mb-3">
                        ${etiquetas.map(t => `<span class="inline-flex items-center h-[22px] bg-[#EE5622] text-white
                            text-[11.5px] font-poppins font-semibold px-2.5 rounded-full">${t}</span>`).join('')}
                        <span class="inline-flex items-center h-[22px] bg-[#EE5622] text-white text-[11.5px]
                            font-poppins font-semibold px-2.5 rounded-full">x${state.quantity}</span>
                    </div>

                    ${p.tipo === 'arepa' ? `
                        <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Tipo de arepa</h3>
                        <div class="flex gap-2 mb-3">
                            ${Store.TIPOS_AREPA.map(t => `<button type="button" data-set-option="tipo"
                                data-value="${t.nombre}" class="${chip(state.tipo === t.nombre)}">${t.nombre}${
                                    t.ajuste ? ` (${t.ajuste.toLocaleString('en-US')})` : ''
                                }</button>`).join('')}
                        </div>
                        <h3 class="font-poppins font-bold text-[17px] text-black mb-2">Añadidos</h3>
                        <div class="flex flex-col space-y-2.5 mb-3">
                            ${Store.ANADIDOS.map(a => UI.Checkbox({
                                checked: state.addons[a.clave],
                                label: `${a.nombre} (+${a.precio.toLocaleString('en-US')} COP)`,
                                extraAttributes: `data-toggle-addon="${a.clave}"`
                            })).join('')}
                        </div>
                    ` : ''}

                    ${p.tipo === 'bebida' ? `
                        <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Tamaño</h3>
                        <div class="flex flex-wrap gap-2 mb-3">
                            ${Store.TAMANOS.map(t => `<button type="button" data-set-option="tamano"
                                data-value="${t.nombre}"
                                class="${chip(state.tamano === t.nombre)}">${t.nombre}</button>`).join('')}
                        </div>
                    ` : ''}

                    <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">
                        Cantidad
                    </h3>

                    <div class="inline-flex items-center gap-1.5 h-[42px] border-[1.5px] border-black rounded-[14px]
                        px-1 py-0.5 select-none self-start mb-3">
                        <button
                            type="button"
                            data-modal-qty-return="true"
                            class="h-[32px] bg-[#581E19] hover:bg-[#431612] text-white text-[11.5px] font-poppins px-3
                                rounded-full flex items-center justify-center cursor-pointer transition-all
                                active:scale-95"
                        >
                            Devolver todo
                        </button>

                        <button
                            type="button"
                            data-modal-qty-delta="-1"
                            class="w-[28px] h-[32px] bg-[#EE5622] hover:bg-[#d94716] text-white text-[16px] font-poppins
                                font-bold rounded-full flex items-center justify-center cursor-pointer transition-all
                                active:scale-95"
                        >
                            -
                        </button>

                        <div class="h-[32px] bg-[#EE5622] text-white text-[11.5px] font-poppins font-semibold px-3
                            rounded-full flex items-center justify-center">
                            Cantidad: ${state.quantity}
                        </div>

                        <button
                            type="button"
                            data-modal-qty-delta="1"
                            class="w-[28px] h-[32px] bg-[#EE5622] hover:bg-[#d94716] text-white text-[16px] font-poppins
                                font-bold rounded-full flex items-center justify-center cursor-pointer transition-all
                                active:scale-95"
                        >
                            +
                        </button>
                    </div>

                    <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">
                        Detalles
                    </h3>

                    <input
                        id="modal-kitchen-note"
                        type="text"
                        value="${esc(state.note || '')}"
                        placeholder="Mensaje para cocina"
                        class="w-full h-[44px] bg-white border-[1.5px] border-black rounded-full px-4 font-poppins
                            text-[14px] text-black placeholder-[#9E9E9E] outline-none shadow-sm focus:border-[#EE5622]
                            mb-4"
                    />

                    <div class="w-full bg-[#1A1A1A] text-white rounded-[24px] p-3.5 pl-5 pr-3 flex items-center
                        justify-between shadow-xl select-none">
                        <div class="flex flex-col">
                            <span class="font-poppins text-[12px] text-[#A0A0A0] block leading-tight">total:</span>
                            <span class="font-poppins font-bold text-[18px] text-white block leading-tight mt-0.5">
                                ${totalFormatted}
                            </span>
                        </div>

                        <button
                            type="button"
                            id="btn-modal-confirm-add"
                            class="h-[46px] bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-bold
                                text-[14px] px-5 rounded-full flex items-center justify-center cursor-pointer
                                transition-all active:scale-95 shadow"
                        >
                            Agregar al carrito
                        </button>
                    </div>

                </div>
            </div>
        `;
    }

    // Modal 2: pregunta de domicilio
    if (Store.activeModal === 'delivery_question') {
        return `
            <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 select-none">
                <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                    aria-label="Cerrar" data-modal-close="true"></button>

                <div class="relative w-full max-w-[340px] sm:max-w-[360px] bg-[#F7F7F7] rounded-[38px] p-7 pt-8 pb-9
                    shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col items-start z-10">
                    <h2 class="font-poppins font-extrabold text-black text-[28px] sm:text-[30px] tracking-tight
                        leading-none text-left">
                        ¿Será domicilio?
                    </h2>
          
                    <div class="w-[170px] h-[5px] bg-[#EE5622] rounded-full mt-2 mb-8"></div>

                    <div class="flex items-center justify-center gap-6 sm:gap-7 w-full mt-1">
                        <button
                            type="button"
                            id="btn-delivery-yes"
                            class="w-[100px] sm:w-[110px] h-[64px] bg-[#EE5622] hover:bg-[#d94716] text-white
                                font-poppins font-bold text-[22px] rounded-[22px] border-[2.5px] border-black
                                shadow-[0_6px_16px_rgba(0,0,0,0.25)] flex items-center justify-center
                                transition-transform active:scale-95 cursor-pointer"
                        >
                            Sí
                        </button>

                        <button
                            type="button"
                            id="btn-delivery-no"
                            class="w-[100px] sm:w-[110px] h-[64px] bg-[#752814] hover:bg-[#5e1f0e] text-white
                                font-poppins font-bold text-[22px] rounded-[22px] border-[2.5px] border-black
                                shadow-[0_6px_16px_rgba(0,0,0,0.25)] flex items-center justify-center
                                transition-transform active:scale-95 cursor-pointer"
                        >
                            No
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Modal 3: ingreso de dirección de domicilio
    if (Store.activeModal === 'delivery_address') {
        return `
            <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 select-none">
                <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                    aria-label="Cerrar" data-modal-close="true"></button>

                <div class="relative w-full max-w-[360px] sm:max-w-[400px] bg-[#F7F7F7] rounded-[38px] p-7 pt-8 pb-9
                    shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col items-start z-10">
                    <h2 class="font-poppins font-extrabold text-black text-[26px] sm:text-[28px] tracking-tight
                        leading-none text-left">
                        Ingresa tu domicilio
                    </h2>
          
                    <div class="w-[210px] h-[5px] bg-[#EE5622] rounded-full mt-2 mb-8"></div>

                    <div class="flex items-center gap-3 w-full mt-1">
                        <div class="flex-1 h-[54px] bg-white rounded-[20px] border-[2.5px] border-black px-4 flex
                            items-center shadow-sm">
                            <input
                                id="input-delivery-address"
                                type="text"
                                placeholder="Calle, número y barrio"
                                maxlength="200"
                                value="${esc(Store.deliveryAddress || '')}"
                                class="w-full bg-transparent font-poppins text-[16px] text-black
                                    placeholder:text-[#888888] placeholder:font-normal focus:outline-none text-center"
                            />
                        </div>

                        <button
                            type="button"
                            id="btn-submit-delivery-address"
                            class="h-[54px] px-6 sm:px-7 bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins
                                font-bold text-[18px] rounded-[20px] border-[2.5px] border-black
                                shadow-[0_6px_16px_rgba(0,0,0,0.25)] flex items-center justify-center
                                transition-transform active:scale-95 cursor-pointer flex-shrink-0"
                        >
                            Enviar
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Modal 4: factura y resumen del pedido
    if (Store.activeModal === 'order_invoice') {
        const subtotal = Store.cartItems.reduce((acc, i) => acc + (i.price * i.qty), 0);
        const enMesa = Store.mesa && Store.mesa.estado === 'Aprobada';
        const conEnvio = !enMesa && Store.isDelivery;
        const total = subtotal + (conEnvio ? 2000 : 0);

        return `
            <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 select-none">
                <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                    aria-label="Cerrar" data-modal-close="true"></button>

                <div class="relative w-full max-w-[360px] sm:max-w-[390px] bg-[#F7F7F7] rounded-[38px] p-6 sm:p-7 pt-7
                    pb-8 shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col items-start z-10 max-h-[92vh]
                    overflow-y-auto no-scrollbar">
          
                    <h2 class="font-poppins font-extrabold text-black text-[25px] sm:text-[27px] tracking-tight
                        leading-tight text-left">
                        Estos son tus productos
                    </h2>

                    <div class="w-[190px] h-[5px] bg-[#EE5622] rounded-full mt-1.5 mb-3.5"></div>

                    <div class="flex items-center gap-2 mb-4">
                        <img
                            src="./assets/ic_comiglori_logo.png"
                            alt="Comiglori"
                            class="w-[28px] h-[28px] object-contain"
                        />
                        <span class="font-poppins font-black text-black text-[21px] tracking-tight leading-none">
                            Comiglori
                        </span>
                    </div>

                    ${enMesa ? `
                        <p class="font-poppins font-bold text-[15px] text-[#EE5622]
                            mb-2">Pedido para la mesa ${Store.mesa.numero}</p>
                        <label for="input-customer-name" class="font-poppins font-semibold text-[13px] text-black
                            mb-1">Tu nombre, para entregarte el pedido</label>
                        <div class="w-full h-[46px] bg-white rounded-[16px] border-[2px] border-black px-4 flex
                            items-center mb-5 shadow-sm">
                            <input id="input-customer-name" type="text" maxlength="60" autocomplete="given-name"
                                placeholder="Ingresa tu nombre" value="${esc(Store.customerName || '')}"
                                class="w-full bg-transparent font-poppins text-[15px] text-black
                                    placeholder:text-[#888888] placeholder:font-normal focus:outline-none" />
                        </div>
                    ` : `
                        <p class="font-poppins
                            font-bold
                            text-[15px]
                            text-[#EE5622]
                            mb-4">${conEnvio ? 'A domicilio' : 'Para recoger'} · ${
                                esc(Store.sesion ? Store.sesion.nombre : '')
                            }</p>
                    `}

                    <div class="w-full space-y-3 mb-2">
                        ${Store.cartItems.map(item => `
                            <div class="flex flex-col w-full select-none">
                                <div class="flex items-center justify-between font-poppins text-[15px] sm:text-[16px]
                                    text-black font-medium leading-tight">
                                    <span class="truncate pr-2">${esc(item.title)} &nbsp; <span class="font-normal
                                        text-[14px]">x${item.qty}</span></span>
                                    <span class="font-normal
                                        flex-shrink-0">${(item.price * item.qty).toLocaleString('en-US')}</span>
                                </div>
                                <div class="h-[4.5px] w-[70%] max-w-[220px] bg-[#9CA3AF] rounded-full mt-1 mb-1"></div>

                                ${item.tag && !item.tag.startsWith('x') ? `
                                    <div class="font-poppins text-[13px] text-[#888888] font-medium leading-tight pl-0.5
                                        mt-0.5">
                                        ${esc(item.tag)}
                                    </div>
                                    <div class="h-[4px] w-[55%] max-w-[170px] bg-[#9CA3AF] rounded-full mt-1
                                        mb-1"></div>
                                ` : ''}
                            </div>
                        `).join('')}

                        ${conEnvio ? `
                            <div class="flex flex-col w-full select-none pt-1">
                                <div class="flex items-center justify-between font-poppins text-[15px] sm:text-[16px]
                                    text-black font-medium leading-tight">
                                    <span class="truncate pr-2">Envío: &nbsp; <span class="font-normal text-[14px]
                                        text-gray-700">${esc(Store.deliveryAddress)}</span></span>
                                    <span class="font-normal flex-shrink-0">2,000</span>
                                </div>
                                <div class="h-[4.5px] w-[70%] max-w-[220px] bg-[#9CA3AF] rounded-full mt-1 mb-1"></div>
                            </div>
                        ` : ''}
                    </div>

                    <div class="w-full my-5">
                        <span class="font-poppins font-black text-black text-[22px] sm:text-[24px] tracking-tight">
                            TOTAL &nbsp; ${total.toLocaleString('en-US')}
                        </span>
                    </div>

                    <p id="pedido-error" role="alert" class="hidden font-poppins text-[13px] text-[#B23A12]
                        font-semibold mb-2"></p>

                    <button
                        type="button"
                        id="btn-enviar-pedido"
                        class="h-[52px] px-8 bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-bold
                            text-[18px] rounded-[18px] border-[2.5px] border-black shadow-[0_6px_16px_rgba(0,0,0,0.25)]
                            flex items-center justify-center transition-transform active:scale-95 cursor-pointer mt-1"
                    >
                        Enviar pedido
                    </button>

                </div>
            </div>
        `;
    }

    // Modal 5: agregar nuevo producto al inventario
    if (Store.activeModal === 'new_product') {
        const f = Store.newProductForm || {
            category: 'Arepas',
            name: '',
            price: '',
            image: './assets/img_arepa_queso.jpg',
            iconLabel: 'Icono',
            addons: [],
            includeDropdown: false,
            showCategoryDropdown: false,
            showIconPicker: false
        };
        const currentCategory = f.category || (Store.categories[0] || 'Arepas');

        return `
            <div id="modal-new-product-overlay" class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center
                p-4 select-none">
                <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                    aria-label="Cerrar" data-modal-close="true"></button>

                <div class="relative w-full max-w-[340px] sm:max-w-[360px] bg-[#EFE9E7] rounded-[36px] border-[2.5px]
                    border-black p-6 pt-6 pb-6 shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col z-10 max-h-[92vh]
                    overflow-y-auto no-scrollbar animate-fade-in">
          
                    <h2 class="font-poppins font-extrabold text-[#EE5622] text-[28px] sm:text-[30px] tracking-tight
                        leading-none mb-4">
                        Nuevo producto
                    </h2>

                    <div class="w-full mb-3.5">
                        <h3 class="font-poppins font-bold text-[16px] text-black mb-2">
                            Categoría
                        </h3>

                        <div class="flex items-center gap-2 mb-2">
                            <button
                                type="button"
                                id="btn-cat-add"
                                class="w-[36px] h-[36px] bg-[#EE5622] hover:bg-[#d94716] text-white rounded-[11px]
                                    border-[2px] border-black flex items-center justify-center font-bold text-[22px]
                                    leading-none shadow-sm cursor-pointer active:scale-95 transition-transform"
                                title="Agregar nueva categoría"
                            >
                                +
                            </button>

                            <button
                                type="button"
                                id="btn-cat-delete"
                                class="w-[36px] h-[36px] bg-[#541B17] hover:bg-[#3d1310] text-white rounded-[11px]
                                    border-[2px] border-black flex items-center justify-center font-bold text-[22px]
                                    leading-none shadow-sm cursor-pointer active:scale-95 transition-transform"
                                title="Eliminar categoría actual"
                            >
                                -
                            </button>

                            <button
                                type="button"
                                id="btn-cat-edit"
                                class="w-[36px] h-[36px] bg-[#E87A54] hover:bg-[#d46742] text-white rounded-[11px]
                                    border-[2px] border-black flex items-center justify-center shadow-sm cursor-pointer
                                    active:scale-95 transition-transform"
                                title="Renombrar categoría actual"
                            >
                                ${Icons.pencil('w-4 h-4 text-white')}
                            </button>
                        </div>

                        <div class="relative w-full">
                            <button
                                type="button"
                                id="btn-toggle-cat-dropdown"
                                class="w-full h-[48px] bg-white border-[2px] border-black rounded-full p-1.5 flex
                                    items-center justify-between text-left shadow-sm cursor-pointer select-none"
                            >
                                <span class="bg-[#541B17] text-white font-poppins font-bold text-[14.5px] px-5 py-1.5
                                    rounded-full flex items-center shadow-sm">
                                    ${esc(currentCategory)}
                                </span>

                                <span class="w-[30px] h-[30px] bg-[#541B17] text-white rounded-full flex items-center
                                    justify-center mr-0.5">
                                    ${Icons.triangleDown('w-3 h-3 text-white fill-white')}
                                </span>
                            </button>

                            ${f.showCategoryDropdown ? `
                                <div class="absolute top-[54px] left-0 right-0 bg-white border-[2px] border-black
                                    rounded-[20px] p-2 shadow-2xl z-30 space-y-1 animate-fade-in">
                                    ${Store.categories.map(cat => `
                                        <button
                                            type="button"
                                            data-select-new-cat="${esc(cat)}"
                                            class="w-full px-4 py-2 rounded-[14px] font-poppins font-bold text-[13.5px]
                                                text-left cursor-pointer flex items-center justify-between
                                                transition-colors ${
                                                cat.toLowerCase() === currentCategory.toLowerCase()
                                                    ? 'bg-[#541B17] text-white'
                                                    : 'text-black hover:bg-[#FCE5DC]'
                                            }"
                                        >
                                            <span>${esc(cat)}</span>
                                            ${
                                                cat.toLowerCase() === currentCategory.toLowerCase()
                                                    ? Icons.check('w-4 h-4')
                                                    : ''
                                            }
                                        </button>
                                    `).join('')}
                                </div>
                            ` : ''}
                        </div>
                    </div>

                    <div class="w-full mb-3.5">
                        <h3 class="font-poppins font-bold text-[16px] text-black mb-2">
                            INFO
                        </h3>

                        <div class="flex items-center gap-3 w-full">
                            <button
                                type="button"
                                id="btn-select-prod-icon"
                                class="w-[84px] h-[84px] bg-[#FCE5DC] border-[2px] border-black rounded-[22px] flex
                                    flex-col items-center justify-center cursor-pointer shadow-sm relative group
                                    active:scale-95 transition-all flex-shrink-0 overflow-hidden"
                                title="Cambiar imagen o ícono"
                            >
                                ${f.image && f.image !== './assets/img_arepa_queso.jpg' ? `
                                    <img src="${f.image}" alt="Icono" class="w-10 h-10 object-cover rounded-full border
                                        border-black/20" />
                                ` : `
                                    ${Icons.foodOutline('w-8 h-8 text-[#541B17]')}
                                `}
                                <span class="font-poppins font-bold text-[12px] text-black leading-none mt-1">
                                    ${f.iconLabel || 'Icono'}
                                </span>
                            </button>

                            <div class="flex-1 flex flex-col space-y-2">
                                <input
                                    id="input-new-prod-name"
                                    type="text"
                                    placeholder="Ingrese nombre"
                                    value="${esc(f.name || '')}"
                                    class="w-full h-[38px] bg-white border-[2px] border-black rounded-full px-4
                                        font-poppins text-[13px] text-black placeholder:text-[#9E9E9E]
                                        placeholder:font-normal focus:outline-none shadow-sm"
                                />

                                <input
                                    id="input-new-prod-price"
                                    type="text"
                                    placeholder="0000-COP"
                                    value="${esc(f.price || '')}"
                                    class="w-full h-[38px] bg-white border-[2px] border-black rounded-full px-4
                                        font-poppins text-[13px] text-black placeholder:text-[#9E9E9E]
                                        placeholder:font-normal focus:outline-none shadow-sm"
                                />
                            </div>
                        </div>

                        ${f.showIconPicker ? `
                            <div class="w-full bg-white border-[2px] border-black rounded-[20px] p-3 mt-2 shadow-xl z-20
                                space-y-2 animate-fade-in">
                                <p class="font-poppins font-bold text-xs text-black mb-1">Selecciona una imagen:</p>
                                <div class="grid grid-cols-4 gap-2">
                                    <button type="button" data-pick-icon="./assets/img_arepa_queso.jpg"
                                        data-icon-label="Arepa" class="w-full cursor-pointer
                                        p-1 rounded-[10px] border hover:border-black flex flex-col items-center">
                                        <img src="./assets/img_arepa_queso.jpg" alt="Ícono arepa" class="w-9 h-9
                                            object-cover rounded-[8px]" />
                                        <span class="text-[10px] font-poppins mt-0.5">Arepa</span>
                                    </button>
                                    <button type="button" data-pick-icon="./assets/img_cafe.jpg"
                                        data-icon-label="Café" class="w-full cursor-pointer
                                        p-1 rounded-[10px] border hover:border-black flex flex-col items-center">
                                        <img src="./assets/img_cafe.jpg" alt="Ícono café" class="w-9 h-9 object-cover
                                            rounded-[8px]" />
                                        <span class="text-[10px] font-poppins mt-0.5">Café</span>
                                    </button>
                                    <button type="button" data-pick-icon="./assets/img_empanada.jpg"
                                        data-icon-label="Empanada" class="w-full cursor-pointer
                                        p-1 rounded-[10px] border hover:border-black flex flex-col items-center">
                                        <img src="./assets/img_empanada.jpg" alt="Ícono empanada" class="w-9 h-9
                                            object-cover rounded-[8px]" />
                                        <span class="text-[10px] font-poppins mt-0.5">Empanada</span>
                                    </button>
                                    <button type="button" data-pick-icon="./assets/img_bebida.jpg"
                                        data-icon-label="Bebida" class="w-full cursor-pointer
                                        p-1 rounded-[10px] border hover:border-black flex flex-col items-center">
                                        <img src="./assets/img_bebida.jpg" alt="Ícono bebida" class="w-9 h-9
                                            object-cover rounded-[8px]" />
                                        <span class="text-[10px] font-poppins mt-0.5">Bebida</span>
                                    </button>
                                </div>
                            </div>
                        ` : ''}
                    </div>

                    <div class="w-full mb-3.5">
                        <h3 class="font-poppins font-bold text-[16px] text-black mb-2">
                            Añadidos (Checklist)
                        </h3>

                        <button
                            type="button"
                            id="btn-add-checklist-item"
                            class="h-[36px] px-4 bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-bold
                                text-[13px] rounded-full border-[2px] border-black shadow-sm flex items-center
                                justify-center cursor-pointer active:scale-95 transition-transform self-start"
                        >
                            + Agregar Adicional
                        </button>

                        ${(f.addons && f.addons.length > 0) ? `
                            <div class="flex flex-wrap gap-1.5 mt-2.5">
                                ${f.addons.map((add, idx) => `
                                    <span class="inline-flex items-center gap-1.5 bg-[#FCE5DC] border-[1.5px]
                                        border-black rounded-full px-3 py-0.5 font-poppins text-xs font-semibold
                                        text-black">
                                        ${esc(add)}
                                        <button type="button" data-remove-addon-idx="${idx}" class="text-[#541B17]
                                            font-bold hover:text-red-600 cursor-pointer">×</button>
                                    </span>
                                `).join('')}
                            </div>
                        ` : ''}

                        <label class="flex items-center gap-2.5 cursor-pointer mt-3 select-none">
                            <input
                                type="checkbox"
                                id="chk-new-prod-dropdown"
                                ${f.includeDropdown ? 'checked' : ''}
                                class="w-4 h-4 rounded-[4px] border-[1.5px] border-black accent-[#EE5622]
                                    cursor-pointer"
                            />
                            <span class="font-poppins font-semibold text-[13.5px] text-black leading-tight">
                                Incluir menú desplegable (ej. Tamaños)
                            </span>
                        </label>
                    </div>

                    <button
                        type="button"
                        id="btn-save-new-product"
                        class="w-full h-[52px] bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-extrabold
                            text-[18px] rounded-full border-[2.5px] border-black shadow-[0_4px_14px_rgba(0,0,0,0.2)]
                            flex items-center justify-center cursor-pointer active:scale-98 transition-transform mt-3"
                    >
                        Agregar producto
                    </button>

                </div>
            </div>
        `;
    }

    return '';
}


// ===== screens/home.js =====



// Pantalla principal del menú
function renderHome() {
    const categories = Store.categories || CATEGORIES;

    // Filtrar productos según el término de búsqueda actual
    const filteredProducts = Store.searchQuery
        ? Store.products.filter(p => p.title.toLowerCase().includes(Store.searchQuery.toLowerCase()))
        : Store.products;

    return `
        <div class="w-full min-h-screen bg-[#F2EDEC] flex flex-col select-none pb-32">

            <header class="w-full max-w-2xl mx-auto px-4 pt-5 pb-3 flex items-center gap-3">
                ${UI.SearchBar({ id: 'home-search-input', value: Store.searchQuery })}

                <button type="button" id="btn-go-admin" title="Acceso Administración" aria-label="Acceso del personal"
                    class="w-[54px] h-[54px] rounded-[18px] border-[2.5px] border-black bg-[#F5F2F0] flex items-center
                        justify-center shadow-sm transition-transform active:scale-90 cursor-pointer flex-shrink-0
                        overflow-hidden relative">
                    <img src="./assets/ic_perfil1.png" alt="" class="w-full h-full object-cover scale-[1.38]
                        pointer-events-none" />
                </button>
            </header>

            ${UI.AvisoMesa({ mesa: Store.mesa })}

            <nav class="w-full max-w-2xl mx-auto px-4 my-2.5 overflow-x-auto no-scrollbar" aria-label="Categorías">
                <div class="flex items-center gap-5 sm:gap-6 py-1">
                    ${categories.map(cat => UI.CategoryItem({ name: cat, image: CATEGORY_IMAGES[cat] })).join('')}
                </div>
            </nav>

            <main class="w-full max-w-2xl mx-auto px-4 space-y-6 mt-3">
                ${categories.map(cat => {
                    const items = filteredProducts.filter(p => (p.category || '').toLowerCase() === cat.toLowerCase());
                    if (items.length === 0) return '';
                    return `
                        <section>
                            <h2 class="font-bagel text-black text-[24px] tracking-wide mb-3 capitalize">${esc(cat)}</h2>
                            <div class="grid grid-cols-2 gap-3.5 sm:gap-5">
                                ${items.map(p => UI.ProductCard({ product: p })).join('')}
                            </div>
                        </section>
                    `;
                }).join('')}
            </main>

        </div>
    `;
}


// ===== screens/category.js =====



// Pantalla de detalle de categoría
function renderCategory() {
    const currentCategory = Store.selectedCategory || 'Arepas';
    const categoryProducts = Store.products.filter(
        p => (p.category || '').toLowerCase() === currentCategory.toLowerCase()
    );

    // Agrupación de productos por subcategoría
    const subcategories = [...new Set(categoryProducts.map(p => p.subcategory || 'General'))];

    return `
        <div class="w-full min-h-screen bg-[#F2EDEC] flex flex-col select-none pb-32">

            ${UI.Header({
                title: currentCategory,
                backAction: 'back-to-home',
                backLabel: 'Volver al inicio',
                variant: 'client'
            })}

            <nav class="w-full max-w-2xl mx-auto px-4 my-3 overflow-x-auto no-scrollbar" aria-label="Categorías">
                <div class="flex items-center gap-5 sm:gap-6 py-1">
                    ${(Store.categories || CATEGORIES).map(cat => UI.CategoryItem({
                        name: cat,
                        image: CATEGORY_IMAGES[cat],
                        active: currentCategory.toLowerCase() === cat.toLowerCase(),
                        dimInactive: true
                    })).join('')}
                </div>
            </nav>

            <main class="w-full max-w-2xl mx-auto px-4 space-y-6 mt-1">
                ${subcategories.map(subcat => {
                    const prods = categoryProducts.filter(p => (p.subcategory || 'General') === subcat);
                    if (prods.length === 0) return '';
                    return `
                        <section>
                            <h2 class="font-poppins text-black text-[22px] font-medium mb-3
                                capitalize">${esc(subcat)}</h2>
                            <div class="grid grid-cols-2 gap-3.5 sm:gap-5">
                                ${prods.map(p => UI.ProductCard({ product: p })).join('')}
                            </div>
                        </section>
                    `;
                }).join('')}

                ${categoryProducts.length === 0 ? `
                    <p class="text-center py-20 font-bagel text-black
                        text-[22px]">No hay productos en esta categoría</p>
                ` : ''}
            </main>

        </div>
    `;
}


// ===== screens/cart.js =====




// Pantalla del carrito de compras
function renderCart() {
    const totalAmount = Store.cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const cartCount = Store.cartItems.reduce((acc, it) => acc + it.qty, 0);

    return `
        <div class="w-full min-h-screen bg-[#F2EDEC] flex flex-col justify-between select-none">

            ${UI.Header({
                title: 'Carrito',
                backAction: 'back-to-home',
                backLabel: 'Volver al inicio',
                variant: 'client'
            })}

            ${Store.sesion && Store.sesion.rol === 'Cliente' ? `
                <p class="w-full max-w-md mx-auto px-4 pt-3 font-poppins text-[13px] text-black flex items-center
                    justify-between">
                    <span>Sesión de <strong>${esc(Store.sesion.nombre)}</strong></span>
                    <button type="button" data-action="logout" class="underline font-semibold">Salir</button>
                </p>
            ` : ''}

            <main class="flex-1 w-full max-w-md mx-auto px-4 py-4 space-y-3.5 overflow-y-auto">
                ${Store.cartItems.map(item => UI.CartItemCard({ item })).join('')}

                ${Store.cartItems.length === 0 ? `
                    <div class="text-center py-20">
                        <p class="font-bagel text-black text-[22px]">Tu carrito está vacío</p>
                        <p class="font-poppins text-sm text-gray-500
                            mt-1">Agrega unas ricas arepas para comenzar tu pedido.</p>
                    </div>
                ` : ''}
            </main>

            <footer class="w-full max-w-md mx-auto px-4 pb-4 pt-1 z-30">
                <div class="w-full bg-black rounded-[28px] p-4 flex flex-col items-center gap-3.5 border-2 border-black
                    shadow-brutal select-none">
                    <div class="w-full flex items-center justify-between px-1">
                        <div class="flex flex-col">
                            <span class="font-poppins text-[13px] text-white/80 leading-tight">total:</span>
                            <span class="font-poppins font-bold text-[20px] text-white
                                leading-tight">${totalAmount.toLocaleString('en-US')} COP</span>
                        </div>

                        ${UI.Button({
                            label: 'Hacer pedido',
                            size: 'md',
                            attrs: 'id="btn-hacer-pedido"',
                            extraClasses: 'px-5 h-[48px] text-[16px]'
                        })}
                    </div>

                    ${floatingNav('cart', cartCount, true)}
                </div>
            </footer>

        </div>
    `;
}


// ===== screens/adminAuth.js =====


// Pantalla de inicio de sesión del personal
function renderAdminAuth() {
    const campo = 'w-full h-[48px] lg:h-[60px] bg-white rounded-full border-[2.5px] border-black px-4 shadow-sm ' +
        'font-poppins text-center text-[15px] lg:text-[18px] text-black placeholder:text-[#888888] ' +
        'focus:outline-none';

    const content = `
        <form id="admin-auth-form" class="flex flex-col items-center select-none" onsubmit="return false">

            <div class="w-[300px] sm:w-[320px] lg:w-[520px] bg-[#F3DDD5] rounded-[38px] lg:rounded-[56px] border-[3.5px]
                lg:border-[5px] border-black p-6 sm:p-7 lg:p-12 shadow-brutal flex flex-col items-center gap-3">
                <img src="./assets/ic_perfil1.png" alt="" class="w-[96px] h-[96px] lg:w-[130px] lg:h-[130px]
                    object-contain pointer-events-none drop-shadow-sm mb-3" />

                <label for="admin-auth-email" class="sr-only">Correo</label>
                <input id="admin-auth-email" type="email" placeholder="correo" autocomplete="username"
                    class="${campo}" />

                <label for="admin-auth-password" class="sr-only">Contraseña</label>
                <input id="admin-auth-password" type="password" placeholder="contraseña"
                    autocomplete="current-password"
                    class="${campo}" />
            </div>

            ${UI.Button({
                label: 'Ingresar',
                attrs: 'id="btn-admin-auth-submit"',
                extraClasses: 'w-[180px] lg:w-[260px] mt-5'
            })}

            <p id="admin-auth-error" role="alert" class="hidden max-w-[300px] font-poppins text-xs text-white
                bg-black/70 px-3 py-1 rounded-full font-bold mt-3 text-center"></p>
        </form>
    `;

    return UI.AdminLayout({
        title: 'Ingreso del personal',
        backAction: 'back-to-home',
        backLabel: 'Volver al inicio',
        content,
        outerClass: 'flex-1 overflow-hidden',
        contentClass: 'items-center justify-center px-4 py-8'
    });
}


// ===== screens/adminProfiles.js =====


// Pantalla de selección de perfiles del personal
function renderAdminProfiles() {
    const profiles = [
        { id: 'admin_dashboard', title: 'Admin', image: './assets/ic_perfil1.png' },
        { id: 'kitchen', title: 'Cocina', image: './assets/ic_perfil_cocina.png' },
        { id: 'sales', title: 'Ventas', image: './assets/ic_perfil_ventas.png' }
    ];

    const content = `
        <div class="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-7 lg:gap-14 w-full max-w-4xl
            lg:max-w-6xl mx-auto my-auto py-4">
            ${profiles.map(p => UI.ProfileCard({
                title: p.title,
                image: p.image,
                attrs: `data-select-profile="${p.id}"`
            })).join('')}
        </div>
    `;

    return UI.AdminLayout({
        title: 'Selecciona tu perfil',
        backAction: 'logout',
        backLabel: 'Cerrar sesión',
        content,
        contentClass: 'items-center justify-center px-4 py-8'
    });
}


// ===== screens/adminDashboard.js =====


// Panel principal de administración
function renderAdminDashboard() {
    const opciones = [
        { dest: 'admin_reports', label: 'Ver reporte' },
        { dest: 'admin_inventory', label: 'Modificar inventario' },
        { dest: 'admin_roles', label: 'Administrar roles' }
    ];

    const content = `
        <nav class="w-full max-w-[320px] lg:max-w-[520px] flex flex-col items-center space-y-5 lg:space-y-7 my-auto
            py-8" aria-label="Opciones del administrador">
            ${opciones.map(o => UI.Button({
                label: o.label,
                variant: 'burgundy',
                attrs: `data-admin-dest="${o.dest}"`,
                extraClasses: 'w-full'
            })).join('')}
        </nav>
    `;

    return UI.AdminLayout({
        title: 'Panel de Administrador',
        backAction: 'back-to-profiles',
        backLabel: 'Volver a perfiles',
        content,
        outerClass: 'flex-1 overflow-hidden',
        contentClass: 'items-center justify-center px-4'
    });
}


// ===== screens/adminInventory.js =====



// Pantalla de inventario de administrador

// Estado local para alternar el modo de eliminación
let isDeleteMode = false;

function setInventoryDeleteMode(val) {
    isDeleteMode = val;
}

function getInventoryDeleteMode() {
    return isDeleteMode;
}

function renderAdminInventory() {
    const categories = Store.categories && Store.categories.length > 0
        ? Store.categories
        : CATEGORIES;

    const sections = categories.map(cat => ({
        category: cat,
        items: Store.products.filter(p => (p.category || '').toLowerCase() === cat.toLowerCase())
    }));

    const botonCuadrado = 'w-[52px] h-[52px] lg:w-[64px] lg:h-[64px] text-white rounded-[18px] border-[2.5px] ' +
        'border-black flex items-center justify-center shadow-md cursor-pointer transition-all active:scale-90 ' +
        'flex-shrink-0 font-poppins font-bold leading-none';

    const content = `
        <div class="w-full max-w-5xl lg:max-w-none mx-auto flex flex-col">

            <div class="flex items-center justify-between gap-3 w-full mb-4">
                <h2 class="flex-1 lg:flex-none lg:w-[460px] h-[52px] lg:h-[64px] bg-black rounded-full border-[2px]
                    border-black px-6 flex items-center shadow-lg font-bagel text-white text-[22px] lg:text-[30px]
                    tracking-wide leading-none pt-0.5">
                    Productos
                </h2>

                <button type="button" id="btn-inventory-toggle-delete" aria-pressed="${isDeleteMode}"
                    title="${isDeleteMode ? 'Desactivar modo eliminar' : 'Activar modo eliminar'}"
                    class="${botonCuadrado} text-[28px] bg-[#581E19] hover:bg-[#451612]
                        ${isDeleteMode ? 'ring-4 ring-[#EE5622] scale-105' : ''}">-</button>

                <button type="button" id="btn-inventory-new-product" title="Nuevo Producto"
                    class="${botonCuadrado} text-[26px] bg-[#EE5622] hover:bg-[#d94716]">+</button>
            </div>

            <p class="inline-block bg-black text-white font-poppins font-medium text-[13px] rounded-full px-4 py-2
                mb-4">
                Usa − y + para actualizar las existencias. En rojo: stock crítico, ${STOCK_CRITICO} unidades o menos.
            </p>

            <div class="space-y-6 mt-1 pb-16">
                ${sections.map(sec => `
                    <section class="flex flex-col">
                        <h2 class="font-bagel text-white text-[24px] lg:text-[30px] tracking-wide mb-3
                            leading-none">${esc(sec.category)}</h2>
                        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-5
                            justify-items-center">
                            ${sec.items.map(prod => UI.InventoryCard({
                                product: prod,
                                deleteMode: isDeleteMode,
                                stockCritico: STOCK_CRITICO
                            })).join('')}
                        </div>
                    </section>
                `).join('')}
            </div>

        </div>
    `;

    return UI.AdminLayout({
        title: 'Inventario',
        backAction: 'back-to-dashboard',
        backLabel: 'Volver al panel',
        content,
        outerClass: 'flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-5',
        contentClass: 'items-stretch justify-start'
    });
}


// ===== screens/sales.js =====



// Pantalla de Ventas: mesas por abrir, pedidos por aceptar y pedidos listos para entregar
function renderSales() {
    const { pedidos, cargado } = Store.personal;
    // Primero las mesas que piden apertura, luego las ocupadas
    const orden = { Solicitada: 0, Ocupada: 1, Bloqueada: 2, Libre: 3 };
    const mesas = [...Store.personal.mesas].sort((x, y) => orden[x.estado] - orden[y.estado] || x.numero - y.numero);
    const pendientes = pedidos.filter(p => p.estado === 'Pendiente');
    const listos = pedidos.filter(p => p.estado === 'Listo');
    const fila = 'w-full flex flex-nowrap sm:flex-wrap items-start gap-4 overflow-x-auto sm:overflow-visible px-6 ' +
        'py-2 snap-x no-scrollbar';
    const vacio = (texto) => `<p class="font-poppins text-white text-[15px] px-6">${texto}</p>`;

    const content = `
        <section class="mb-6">
            <div class="px-6 mb-3">${UI.SectionTitle({
                text: 'Mesas',
                subtitle: 'Aprueba la mesa solo si ves a alguien sentado'
            })}</div>
            <div class="${fila}">
                ${mesas.map(mesa => UI.MesaCard({ mesa })).join('')}
            </div>
        </section>

        <section class="mb-6">
            <div class="px-6 mb-3">${UI.SectionTitle({ text: 'Pedidos por aceptar' })}</div>
            <div class="${fila}">
                ${pendientes.map(order => UI.SalesOrderCard({ order })).join('')
                    || vacio(cargado ? 'No hay pedidos pendientes' : 'Cargando pedidos...')}
            </div>
        </section>

        <section>
            <div class="px-6 mb-3">${UI.SectionTitle({ text: 'Listos para entregar' })}</div>
            <div class="${fila}">
                ${listos.map(order => UI.SalesOrderCard({ order })).join('') || vacio('Nada listo por ahora')}
            </div>
        </section>
    `;

    return UI.AdminLayout({ title: 'Ventas', ...salidaDelPersonal(), content });
}


// ===== screens/kitchen.js =====



// Pantalla de Cocina: pedidos aceptados por Ventas, del más antiguo al más nuevo
function renderKitchen() {
    const { pedidos, cargado } = Store.personal;

    const content = `
        <div class="w-full px-6 mb-4">
            ${UI.SectionTitle({
                text: 'Pedidos en preparación',
                subtitle: 'El primero de la izquierda es el más antiguo'
            })}
        </div>

        <div class="w-full flex flex-nowrap sm:flex-wrap items-start justify-start gap-4 overflow-x-auto
            sm:overflow-visible px-6 py-2 snap-x snap-mandatory no-scrollbar">
            ${pedidos.map(order => UI.KitchenCard({ order })).join('')}

            ${pedidos.length === 0 ? `
                <p class="w-full text-center py-12 font-bagel text-white text-[20px]
                    drop-shadow-md">${cargado ? 'No hay pedidos en preparación' : 'Cargando pedidos...'}</p>
            ` : ''}
        </div>
    `;

    return UI.AdminLayout({
        title: 'Cocina',
        ...salidaDelPersonal(),
        content,
        contentClass: 'items-stretch justify-start pt-7 pb-16'
    });
}


// ===== screens/adminReports.js =====



// Pantalla de reportes y estadísticas

// Estado del menú desplegable de filtros
let isReportsDropdownOpen = false;

function toggleReportsDropdown() {
    isReportsDropdownOpen = !isReportsDropdownOpen;
}

function setReportsDropdownOpen(val) {
    isReportsDropdownOpen = val;
}

function renderAdminReports() {
    const currentStats = Store.reportsStats[Store.reportsFilter] || Store.reportsStats['Mes'];
    const grilla = 'grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 w-full lg:max-w-[820px]';

    const content = `
        <div class="w-full max-w-4xl lg:max-w-none mx-auto px-4 sm:px-6">

            <section class="flex flex-col gap-3.5 mb-6">
                ${UI.SectionTitle({ text: 'Ventas del día' })}
                <div class="${grilla}">
                    ${UI.StatCard({ label: 'TOTAL', value: '300,000-COP', detail: '67 productos vendidos' })}
                    ${UI.StatCard({
                        label: 'Producto más vendido',
                        value: 'Arepa con queso',
                        detail: '12 unidades',
                        valueFont: 'poppins'
                    })}
                </div>
            </section>

            <section class="flex flex-col gap-3">
                ${UI.SectionTitle({ text: 'Filtrar' })}
                <div class="mb-0.5">
                    ${UI.Dropdown({
                        id: 'btn-toggle-reports-dropdown',
                        options: ['Mes', 'Semana', 'Día', 'Año'],
                        selected: Store.reportsFilter,
                        open: isReportsDropdownOpen,
                        optionAttr: 'data-select-report-filter'
                    })}
                </div>
                <div class="${grilla}">
                    ${UI.StatCard({ label: 'TOTAL', value: currentStats.total, detail: currentStats.units })}
                    ${UI.StatCard({
                        label: 'Producto más vendido',
                        value: currentStats.topProduct,
                        detail: currentStats.topUnits,
                        valueFont: 'poppins'
                    })}
                </div>
            </section>

        </div>
    `;

    return UI.AdminLayout({
        title: 'Reportes',
        backAction: 'back-to-dashboard',
        backLabel: 'Volver al panel',
        content,
        contentClass: 'items-stretch justify-start pt-7 pb-16'
    });
}


// ===== screens/adminRoles.js =====


// Pantalla de administración de roles
function renderAdminRoles() {
    const roles = [
        { title: 'Ventas', image: './assets/ic_perfil_ventas.png' },
        { title: 'Cocina', image: './assets/ic_perfil_cocina.png' },
        { title: 'Administrador', image: './assets/ic_perfil1.png' }
    ];

    const tarjetaRol = (rol) => `
        <div class="flex flex-col items-center gap-2 lg:gap-3 w-[150px] lg:w-[250px]">
            ${UI.ProfileCard({ title: rol.title, image: rol.image, compact: true })}
            ${UI.Button({
                label: 'Ver usuarios',
                variant: 'orange',
                size: 'sm',
                attrs: `data-toast="Usuarios con rol ${rol.title}"`,
                extraClasses: 'w-full'
            })}
        </div>
    `;

    const content = `
        <div class="w-full max-w-xl lg:max-w-4xl mx-auto flex flex-col items-center gap-5 px-4">
            <div class="flex items-start justify-center gap-4 sm:gap-6 lg:gap-10">
                ${roles.slice(0, 2).map(tarjetaRol).join('')}
            </div>
            ${tarjetaRol(roles[2])}
        </div>
    `;

    return UI.AdminLayout({
        title: 'Roles',
        backAction: 'back-to-dashboard',
        backLabel: 'Volver al panel',
        content,
        contentClass: 'items-center justify-start pt-6 pb-16'
    });
}


// ===== screens/clienteAuth.js =====



// Pantalla de cuenta del cliente: iniciar sesión o crear una cuenta para pedir a domicilio o para recoger
function renderClienteAuth() {
    const registro = Store.modoCuenta === 'registro';
    const campo = 'w-full h-[48px] bg-white rounded-full border-[2.5px] border-black px-4 font-poppins text-[15px] ' +
        'text-black placeholder:text-[#888888] focus:outline-none focus:border-[#EE5622]';
    const etiqueta = 'font-poppins font-semibold text-[13px] text-black pl-2';
    const pestana = (activa) => 'flex-1 h-[40px] rounded-full font-poppins font-bold text-[14px] transition-colors ' +
        (activa ? 'bg-[#EE5622] text-white' : 'text-black');

    return `
        <div class="w-full min-h-screen bg-[#F2EDEC] flex flex-col select-none">
            ${UI.Header({
                title: 'Mi cuenta',
                backAction: 'back-to-cart',
                backLabel: 'Volver al carrito',
                variant: 'client'
            })}

            <main class="w-full max-w-md mx-auto px-5 py-6 flex flex-col gap-5">
                <p class="font-poppins text-[14px] text-black">
                    Para pedir a domicilio o para recoger necesitas una cuenta.
                    Si estás en el restaurante, mejor escanea el QR de tu mesa.
                </p>

                <div class="flex gap-1 bg-white rounded-full border-[2px] border-black p-1" role="tablist">
                    <button type="button" role="tab" aria-selected="${!registro}" data-modo-cuenta="ingresar"
                        class="${pestana(!registro)}">Ingresar</button>
                    <button type="button" role="tab" aria-selected="${registro}" data-modo-cuenta="registro"
                        class="${pestana(registro)}">Crear cuenta</button>
                </div>

                <form id="form-cuenta-cliente" class="flex flex-col gap-3" onsubmit="return false" novalidate>
                    ${registro ? `
                        <label for="cliente-nombres" class="${etiqueta}">Nombres</label>
                        <input id="cliente-nombres" type="text" autocomplete="given-name" maxlength="50"
                            class="${campo}" />
                        <label for="cliente-apellidos" class="${etiqueta}">Apellidos</label>
                        <input id="cliente-apellidos" type="text" autocomplete="family-name" maxlength="50"
                            class="${campo}" />
                        <label for="cliente-telefono" class="${etiqueta}">Celular</label>
                        <input id="cliente-telefono" type="tel" inputmode="numeric" autocomplete="tel" maxlength="10"
                            placeholder="3001234567" class="${campo}" />
                    ` : ''}
                    <label for="cliente-email" class="${etiqueta}">Correo</label>
                    <input id="cliente-email" type="email" autocomplete="email" maxlength="150" class="${campo}" />
                    <label for="cliente-password"
                        class="${etiqueta}">Contraseña${registro ? ', mínimo 8 caracteres' : ''}</label>
                    <input id="cliente-password" type="password"
                        autocomplete="${registro ? 'new-password' : 'current-password'}" class="${campo}" />

                    <p id="cliente-error" role="alert" class="hidden font-poppins text-[13px] text-white bg-black/80
                        px-3 py-2 rounded-[14px] font-semibold text-center"></p>

                    ${UI.Button({
                        label: registro ? 'Crear cuenta' : 'Ingresar',
                        attrs: 'id="btn-cuenta-cliente"',
                        extraClasses: 'w-full mt-2'
                    })}
                </form>
            </main>
        </div>
    `;
}


// ===== app.js =====



// Importación de pantallas













// Componentes globales




// Orden en que se arma la pantalla
function renderApp() {
    const app = document.getElementById('app');
    if (!app) return;

    // Las pantallas del personal piden sesión y solo se abren si el rol las tiene permitidas
    const esDelPersonal = Object.values(ROLES).some(r => r.pantallas.includes(Store.currentScreen));
    if (esDelPersonal) {
        const permitidas = Store.sesion ? ROLES[Store.sesion.rol].pantallas : [];
        if (!permitidas.includes(Store.currentScreen)) {
            Store.currentScreen = Store.sesion ? ROLES[Store.sesion.rol].inicio : 'admin_auth';
        }
    }

    // Renderizar la pantalla según el estado actual
    let screenHtml = '';
    switch (Store.currentScreen) {
        case 'home':
            screenHtml = renderHome();
            break;
        case 'category':
            screenHtml = renderCategory();
            break;
        case 'cart':
            screenHtml = renderCart();
            break;
        case 'admin_auth':
            screenHtml = renderAdminAuth();
            break;
        case 'admin_profiles':
            screenHtml = renderAdminProfiles();
            break;
        case 'admin_dashboard':
            screenHtml = renderAdminDashboard();
            break;
        case 'admin_inventory':
            screenHtml = renderAdminInventory();
            break;
        case 'sales':
            screenHtml = renderSales();
            break;
        case 'kitchen':
            screenHtml = renderKitchen();
            break;
        case 'admin_reports':
            screenHtml = renderAdminReports();
            break;
        case 'admin_roles':
            screenHtml = renderAdminRoles();
            break;
        case 'cliente_auth':
            screenHtml = renderClienteAuth();
            break;
        default:
            screenHtml = renderHome();
    }

    // Barra de navegación flotante
    const isShoppingScreen = ['home', 'category'].includes(Store.currentScreen);
    const navHtml = isShoppingScreen ? floatingNav('home', Store.cartItems.length) + UI.BotonEscanear() : '';

    // Modales y ventanas emergentes
    const modalsHtml = renderModals();

    // Ensamblaje final en el DOM
    app.innerHTML = `${screenHtml}${navHtml}${modalsHtml}`;
    vigilarPantallaPersonal();
}

// Gestión global de eventos
let eventsInitialized = false;

function setupEvents() {
    if (eventsInitialized) return;
    const app = document.getElementById('app');
    if (!app) return;
    eventsInitialized = true;

    // Eventos de entrada de texto
    app.addEventListener('input', (e) => {
        // Búsqueda en pantalla de inicio
        if (e.target.id === 'home-search-input') {
            Store.searchQuery = e.target.value;
            renderApp();
            // Restaurar el foco y la posición del cursor en el input de búsqueda
            const newInput = document.getElementById('home-search-input');
            if (newInput) {
                newInput.focus();
                newInput.setSelectionRange(newInput.value.length, newInput.value.length);
            }
        } 
        // Nota de cocina en modal de opciones
        else if (e.target.id === 'modal-kitchen-note' && Store.productModal) {
            Store.productModal.note = e.target.value;
        } 
        // Nombre del cliente en factura
        else if (e.target.id === 'input-customer-name') {
            Store.customerName = e.target.value;
        } 
        // Nombre en formulario de nuevo producto
        else if (e.target.id === 'input-new-prod-name' && Store.newProductForm) {
            Store.newProductForm.name = e.target.value;
        } 
        // Precio en formulario de nuevo producto
        else if (e.target.id === 'input-new-prod-price' && Store.newProductForm) {
            Store.newProductForm.price = e.target.value;
        }
    });

    // Eventos de cambio
    app.addEventListener('change', (e) => {
        // Checkbox de menú desplegable en modal de nuevo producto
        if (e.target.id === 'chk-new-prod-dropdown' && Store.newProductForm) {
            Store.newProductForm.includeDropdown = e.target.checked;
        }
    });

    // Eventos de clic
    app.addEventListener('click', (e) => {
        // Navegación por data-nav
        const navBtn = e.target.closest('[data-nav]');
        if (navBtn) {
            const dest = navBtn.getAttribute('data-nav');
            Store.setScreen(dest);
            return;
        }

        // Botones de retroceso y acciones generales
        const actionBtn = e.target.closest('[data-action]');
        if (actionBtn) {
            const act = actionBtn.getAttribute('data-action');
            if (act === 'back-to-home') Store.setScreen('home');
            if (act === 'back-to-cart') Store.setScreen('cart');
            if (act === 'logout') {
                Store.cerrarSesion();
                Store.setScreen('home');
            }
            if (act === 'back-to-profiles') Store.setScreen('admin_profiles');
            if (act === 'back-to-dashboard') Store.setScreen('admin_dashboard');
            return;
        }

        // Botón de acceso administrador en el inicio
        if (e.target.closest('#btn-go-admin')) {
            const esPersonal = Store.sesion && Store.sesion.rol !== 'Cliente';
            Store.setScreen(esPersonal ? ROLES[Store.sesion.rol].inicio : 'admin_auth');
            return;
        }

        // Selección de perfil de administración
        const profileBtn = e.target.closest('[data-select-profile]');
        if (profileBtn) {
            const dest = profileBtn.getAttribute('data-select-profile');
            Store.setScreen(dest);
            return;
        }

        // Navegación dentro del panel de administración
        const adminDestBtn = e.target.closest('[data-admin-dest]');
        if (adminDestBtn) {
            const dest = adminDestBtn.getAttribute('data-admin-dest');
            Store.setScreen(dest);
            return;
        }

        // Selección de categoría desde el carrusel superior
        const catBtn = e.target.closest('[data-select-category]');
        if (catBtn) {
            const cat = catBtn.getAttribute('data-select-category');
            Store.selectedCategory = cat;
            Store.setScreen('category');
            return;
        }

        // Apertura de modal de opciones al hacer clic en producto
        const addProdBtn = e.target.closest('[data-add-product-id]');
        if (addProdBtn) {
            e.stopPropagation();
            const pId = addProdBtn.getAttribute('data-add-product-id');
            const prod = Store.products.find(p => p.id === pId);
            if (prod) {
                Store.openProductModal(prod);
            }
            return;
        }

        const prodCard = e.target.closest('.product-card');
        if (prodCard) {
            const pId = prodCard.getAttribute('data-product-id');
            const prod = Store.products.find(p => p.id === pId);
            if (prod) {
                Store.openProductModal(prod);
            }
            return;
        }

        // Controles de cantidad en el Carrito
        const removeCartBtn = e.target.closest('[data-cart-remove]');
        if (removeCartBtn) {
            const cId = removeCartBtn.getAttribute('data-cart-remove');
            Store.removeCartItem(cId);
            showGlobalToast('Producto devuelto del carrito');
            return;
        }

        const qtyIncBtn = e.target.closest('[data-cart-qty-inc]');
        if (qtyIncBtn) {
            const cId = qtyIncBtn.getAttribute('data-cart-qty-inc');
            Store.updateCartQty(cId, 1);
            return;
        }

        const qtyDecBtn = e.target.closest('[data-cart-qty-dec]');
        if (qtyDecBtn) {
            const cId = qtyDecBtn.getAttribute('data-cart-qty-dec');
            Store.updateCartQty(cId, -1);
            return;
        }

        // Pedir: requiere mesa abierta o cuenta de cliente
        if (e.target.closest('#btn-hacer-pedido')) {
            if (Store.cartItems.length === 0) {
                showGlobalToast('Tu carrito está vacío');
            } else if (Store.mesa && Store.mesa.estado === 'Aprobada') {
                Store.setModal('order_invoice');
            } else if (Store.sesion && Store.sesion.rol === 'Cliente') {
                Store.setModal('delivery_question');
            } else if (Store.mesa && Store.mesa.estado === 'Pendiente') {
                Store.setModal('mesa_estado');
            } else {
                Store.setModal('pedir_requisito');
            }
            return;
        }

        // Escanear el QR de la mesa
        if (e.target.closest('#btn-abrir-escaner') || e.target.closest('[data-abrir-escaner]')) {
            iniciarEscaner();
            return;
        }

        if (e.target.closest('[data-cerrar-escaner]')) {
            detenerEscaner();
            Store.setModal(null);
            return;
        }

        // Unirse a una mesa ocupada con el código de 4 dígitos
        if (e.target.closest('#btn-unirse-mesa')) {
            const codigo = document.getElementById('input-codigo-mesa').value.trim();
            const errorMsg = document.getElementById('mesa-error');
            if (!/^[0-9]{4}$/.test(codigo)) {
                errorMsg.textContent = 'Escribe los 4 dígitos del código';
                errorMsg.classList.remove('hidden');
                return;
            }
            unirseAMesa(Store.mesa.codigoQr, codigo)
                .then(r => {
                    Store.guardarMesa({
                        ...Store.mesa,
                        token: r.token,
                        estado: 'Aprobada',
                        codigoAcceso: r.codigoAcceso,
                        mensaje: null
                    });
                    Store.setModal('mesa_estado');
                    vigilarMesa();
                })
                .catch(error => {
                    errorMsg.textContent = error.message;
                    errorMsg.classList.remove('hidden');
                });
            return;
        }

        if (e.target.closest('[data-olvidar-mesa]')) {
            Store.guardarMesa(null);
            Store.setModal(null);
            return;
        }

        // Cuenta del cliente: cambiar entre ingresar y crear cuenta
        const modoBtn = e.target.closest('[data-modo-cuenta]');
        if (modoBtn) {
            Store.modoCuenta = modoBtn.getAttribute('data-modo-cuenta');
            renderApp();
            return;
        }

        // Cuenta del cliente: ingresar o registrarse
        if (e.target.closest('#btn-cuenta-cliente')) {
            const valor = (id) => (document.getElementById(id)?.value || '').trim();
            const errorMsg = document.getElementById('cliente-error');
            const mostrarError = (texto) => {
                errorMsg.textContent = texto;
                errorMsg.classList.remove('hidden');
            };
            const registro = Store.modoCuenta === 'registro';
            const datos = {
                email: valor('cliente-email'),
                password: document.getElementById('cliente-password').value
            };
            if (registro) {
                Object.assign(
                    datos,
                    {
                        nombres: valor('cliente-nombres'),
                        apellidos: valor('cliente-apellidos'),
                        telefono: valor('cliente-telefono')
                    }
                );
                if (datos.nombres.length < 2 || datos.apellidos.length < 2) {
                    return mostrarError('Escribe tus nombres y apellidos');
                }
                if (!/^3[0-9]{9}$/.test(datos.telefono)) {
                    return mostrarError('El celular debe tener 10 dígitos y empezar por 3');
                }
                if (datos.password.length < 8) return mostrarError('La contraseña debe tener al menos 8 caracteres');
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(datos.email)) return mostrarError('El correo no es válido');
            if (!datos.password) return mostrarError('Escribe tu contraseña');

            const boton = e.target.closest('#btn-cuenta-cliente');
            boton.disabled = true;
            (registro ? registrarCliente(datos) : iniciarSesion(datos.email, datos.password))
                .then(({ usuario, token }) => {
                    if (usuario.rol === 'Cliente') {
                        boton.disabled = false;
                        errorMsg.textContent = 'Esta es una cuenta de cliente. Para pedir usa el carrito.';
                        errorMsg.classList.remove('hidden');
                        return;
                    }
                    Store.iniciarSesion(usuario, token);
                    if (usuario.rol === 'Cliente') {
                        Store.setScreen('cart');
                        showGlobalToast(`Hola, ${usuario.nombre}`);
                    } else {
                        Store.setScreen(ROLES[usuario.rol].inicio);
                    }
                })
                .catch(error => {
                    boton.disabled = false;
                    mostrarError(error.message);
                });
            return;
        }

        // Ventas: acciones sobre las mesas
        const mesaBtn = e.target.closest('[data-mesa-accion]');
        if (mesaBtn) {
            const numero = Number(mesaBtn.getAttribute('data-mesa-numero'));
            const accion = mesaBtn.getAttribute('data-mesa-accion');
            const peticion = accion === 'desbloquear'
                ? accionMesa(numero, 'bloquear', { bloquear: false })
                : accionMesa(numero, accion);
            mesaBtn.disabled = true;
            peticion
                .then(r => showGlobalToast(r.mensaje))
                .catch(error => showGlobalToast(error.message))
                .finally(cargarDatosPersonal);
            return;
        }

        // Ventas y Cocina: avanzar el estado de un pedido
        const pedidoBtn = e.target.closest('[data-pedido-accion]');
        if (pedidoBtn) {
            pedidoBtn.disabled = true;
            cambiarEstadoPedido(
                Number(pedidoBtn.getAttribute('data-pedido-id')),
                pedidoBtn.getAttribute('data-pedido-accion')
            )
                .then(r => showGlobalToast(r.mensaje))
                .catch(error => showGlobalToast(error.message))
                .finally(cargarDatosPersonal);
            return;
        }


        // Inicio de sesión del personal contra el servidor
        if (e.target.closest('#btn-admin-auth-submit')) {
            const email = document.getElementById('admin-auth-email').value.trim();
            const password = document.getElementById('admin-auth-password').value;
            const errorMsg = document.getElementById('admin-auth-error');
            const boton = e.target.closest('#btn-admin-auth-submit');
            boton.disabled = true;
            iniciarSesion(email, password)
                .then(({ usuario, token }) => {
                    if (usuario.rol === 'Cliente') {
                        boton.disabled = false;
                        errorMsg.textContent = 'Esta es una cuenta de cliente. Para pedir usa el carrito.';
                        errorMsg.classList.remove('hidden');
                        return;
                    }
                    Store.iniciarSesion(usuario, token);
                    Store.setScreen(ROLES[usuario.rol].inicio);
                })
                .catch(error => {
                    boton.disabled = false;
                    errorMsg.textContent = error.message;
                    errorMsg.classList.remove('hidden');
                });
            return;
        }

        // Inventario de Administrador: Modo eliminar y Nuevo producto
        if (e.target.closest('#btn-inventory-toggle-delete')) {
            setInventoryDeleteMode(!getInventoryDeleteMode());
            renderApp();
            return;
        }

        const deleteProdBtn = e.target.closest('[data-delete-product-id]');
        if (deleteProdBtn) {
            e.stopPropagation();
            const pId = deleteProdBtn.getAttribute('data-delete-product-id');
            Store.products = Store.products.filter(p => p.id !== pId);
            renderApp();
            return;
        }

        if (e.target.closest('#btn-inventory-new-product')) {
            Store.setModal('new_product');
            return;
        }

        // Opciones de "¿Cómo lo quieres?": tipo de arepa o tamaño de bebida
        const optBtn = e.target.closest('[data-set-option]');
        if (optBtn) {
            const noteInput = document.getElementById('modal-kitchen-note');
            if (noteInput && Store.productModal) Store.productModal.note = noteInput.value;
            Store.setModalOption(optBtn.getAttribute('data-set-option'), optBtn.getAttribute('data-value'));
            return;
        }

        // Inventario: ajustar stock con los botones − y +
        const stockBtn = e.target.closest('[data-stock-delta]');
        if (stockBtn) {
            Store.ajustarStock(
                stockBtn.getAttribute('data-stock-id'),
                Number(stockBtn.getAttribute('data-stock-delta'))
            );
            return;
        }

        // Pantalla de Reportes: Filtro desplegable
        if (e.target.closest('#btn-toggle-reports-dropdown')) {
            toggleReportsDropdown();
            renderApp();
            return;
        }

        const reportFilterBtn = e.target.closest('[data-select-report-filter]');
        if (reportFilterBtn) {
            const f = reportFilterBtn.getAttribute('data-select-report-filter');
            Store.reportsFilter = f;
            setReportsDropdownOpen(false);
            renderApp();
            return;
        }

        // Notificaciones Toast de Roles
        const toastBtn = e.target.closest('[data-toast]');
        if (toastBtn) {
            const msg = toastBtn.getAttribute('data-toast');
            showGlobalToast(msg);
            return;
        }

        // Acciones dentro de Ventanas Modales
        // Cerrar modal al hacer clic en el fondo oscuro o botón cerrar
        if (e.target.closest('[data-modal-close]')) {
            detenerEscaner();
            Store.setModal(null);
            return;
        }

        // Alternar adicional de producto
        const toggleAddonBtn = e.target.closest('[data-toggle-addon]');
        if (toggleAddonBtn) {
            const addon = toggleAddonBtn.getAttribute('data-toggle-addon');
            const noteInput = document.getElementById('modal-kitchen-note');
            if (noteInput && Store.productModal) {
                Store.productModal.note = noteInput.value;
            }
            Store.toggleProductAddon(addon);
            return;
        }

        // Reiniciar cantidad en modal de opciones
        if (e.target.closest('[data-modal-qty-return]')) {
            const noteInput = document.getElementById('modal-kitchen-note');
            if (noteInput && Store.productModal) {
                Store.productModal.note = noteInput.value;
            }
            Store.resetProductModalQty();
            return;
        }

        // Cambiar cantidad en modal de opciones
        const qtyDeltaBtn = e.target.closest('[data-modal-qty-delta]');
        if (qtyDeltaBtn) {
            const delta = parseInt(qtyDeltaBtn.getAttribute('data-modal-qty-delta'), 10) || 0;
            const noteInput = document.getElementById('modal-kitchen-note');
            if (noteInput && Store.productModal) {
                Store.productModal.note = noteInput.value;
            }
            Store.updateProductModalQty(delta);
            return;
        }

        // Confirmar adición de producto personalizado al carrito
        if (e.target.closest('#btn-modal-confirm-add')) {
            const noteInput = document.getElementById('modal-kitchen-note');
            if (noteInput && Store.productModal) {
                Store.productModal.note = noteInput.value;
            }
            const prodName = Store.selectedProduct
                ? (Store.selectedProduct.title || Store.selectedProduct.name)
                : 'Producto';
            Store.confirmAddProductModal();
            showGlobalToast(`¡${prodName} agregado al carrito!`);
            return;
        }

        // Flujo de confirmación de domicilio
        if (e.target.closest('#btn-delivery-yes')) {
            Store.isDelivery = true;
            Store.setModal('delivery_address');
            return;
        }

        if (e.target.closest('#btn-delivery-no')) {
            Store.isDelivery = false;
            Store.setModal('order_invoice');
            return;
        }

        if (e.target.closest('#btn-submit-delivery-address')) {
            const direccion = (document.getElementById('input-delivery-address')?.value || '').trim();
            if (direccion.length < 5) {
                showGlobalToast('Escribe la dirección completa: calle, número y barrio');
                return;
            }
            Store.deliveryAddress = direccion;
            Store.setModal('order_invoice');
            return;
        }

        // Enviar el pedido al servidor
        if (e.target.closest('#btn-enviar-pedido')) {
            const nombreInput = document.getElementById('input-customer-name');
            if (nombreInput) Store.customerName = nombreInput.value;
            const errorMsg = document.getElementById('pedido-error');
            const pedido = armarPedido();
            if (pedido.tokenMesa && pedido.nombre.length < 2) {
                errorMsg.textContent = 'Escribe tu nombre para entregarte el pedido';
                errorMsg.classList.remove('hidden');
                return;
            }
            const boton = e.target.closest('#btn-enviar-pedido');
            boton.disabled = true;
            enviarPedido(pedido)
                .then(r => {
                    Store.cartItems = [];
                    Store.setModal(null);
                    Store.setScreen('home');
                    showGlobalToast(`Pedido ${r.numero} enviado. Ventas lo revisará en un momento.`);
                })
                .catch(error => {
                    boton.disabled = false;
                    if (error.estado === 403 && Store.mesa) {
                        Store.guardarMesa({ ...Store.mesa, estado: 'Cerrada', token: null, mensaje: error.message });
                        Store.setModal('mesa_estado');
                        return;
                    }
                    errorMsg.textContent = error.message;
                    errorMsg.classList.remove('hidden');
                });
            return;
        }

        // --- acciones del modal de nuevo producto ---
        // Agregar nueva categoría
        if (e.target.closest('#btn-cat-add')) {
            const name = prompt('Nombre de la nueva categoría:');
            if (name && name.trim()) {
                Store.addCategory(name.trim());
                showGlobalToast(`Categoría "${name.trim()}" agregada`);
            }
            return;
        }

        // Eliminar categoría actual
        if (e.target.closest('#btn-cat-delete')) {
            const currentCat = Store.newProductForm.category;
            if (Store.categories.length <= 1) {
                showGlobalToast('No puedes eliminar la única categoría');
                return;
            }
            if (confirm(`¿Deseas eliminar la categoría "${currentCat}"?`)) {
                Store.removeCategory(currentCat);
                showGlobalToast(`Categoría "${currentCat}" eliminada`);
            }
            return;
        }

        // Renombrar categoría actual
        if (e.target.closest('#btn-cat-edit')) {
            const currentCat = Store.newProductForm.category;
            const newName = prompt(`Editar nombre de la categoría "${currentCat}":`, currentCat);
            if (newName && newName.trim() && newName.trim() !== currentCat) {
                Store.renameCategory(currentCat, newName.trim());
                showGlobalToast(`Categoría renombrada a "${newName.trim()}"`);
            }
            return;
        }

        // Desplegar menú de categorías en modal de nuevo producto
        if (e.target.closest('#btn-toggle-cat-dropdown')) {
            Store.newProductForm.showCategoryDropdown = !Store.newProductForm.showCategoryDropdown;
            Store.notify();
            return;
        }

        // Seleccionar categoría del menú desplegable
        const selectCatBtn = e.target.closest('[data-select-new-cat]');
        if (selectCatBtn) {
            const cat = selectCatBtn.getAttribute('data-select-new-cat');
            Store.newProductForm.category = cat;
            Store.newProductForm.showCategoryDropdown = false;
            Store.notify();
            return;
        }

        // Abrir/cerrar selector de íconos o imágenes
        if (e.target.closest('#btn-select-prod-icon')) {
            Store.newProductForm.showIconPicker = !Store.newProductForm.showIconPicker;
            Store.notify();
            return;
        }

        // Seleccionar ícono del selector
        const pickIconBtn = e.target.closest('[data-pick-icon]');
        if (pickIconBtn) {
            const iconPath = pickIconBtn.getAttribute('data-pick-icon');
            const iconLabel = pickIconBtn.getAttribute('data-icon-label');
            Store.newProductForm.image = iconPath;
            Store.newProductForm.iconLabel = iconLabel;
            Store.newProductForm.showIconPicker = false;
            Store.notify();
            return;
        }

        // Agregar adicional a la lista de añadidos
        if (e.target.closest('#btn-add-checklist-item')) {
            const item = prompt('Ingresa el nombre del adicional (ej: Queso extra (+500 COP)):');
            if (item && item.trim()) {
                if (!Store.newProductForm.addons) Store.newProductForm.addons = [];
                Store.newProductForm.addons.push(item.trim());
                Store.notify();
            }
            return;
        }

        // Eliminar adicional de la lista
        const removeAddonBtn = e.target.closest('[data-remove-addon-idx]');
        if (removeAddonBtn) {
            const idx = parseInt(removeAddonBtn.getAttribute('data-remove-addon-idx'), 10);
            if (Store.newProductForm.addons && idx >= 0) {
                Store.newProductForm.addons.splice(idx, 1);
                Store.notify();
            }
            return;
        }

        // Guardar nuevo producto en el inventario
        if (e.target.closest('#btn-save-new-product')) {
            const nameInput = document.getElementById('input-new-prod-name');
            const priceInput = document.getElementById('input-new-prod-price');

            const name = nameInput ? nameInput.value.trim() : (Store.newProductForm.name || '');
            const priceRaw = priceInput ? priceInput.value.trim() : (Store.newProductForm.price || '');
            const numericPrice = parseInt(String(priceRaw).replace(/[^0-9]/g, ''), 10) || 5000;

            if (!name) {
                showGlobalToast('Por favor ingresa el nombre del producto');
                if (nameInput) nameInput.focus();
                return;
            }

            const cat = Store.newProductForm.category || (Store.categories[0] || 'Arepas');
            const img = Store.newProductForm.image || './assets/img_arepa_queso.jpg';

            Store.products.push({
                id: 'prod_' + Date.now(),
                name: name,
                title: name,
                category: cat,
                price: numericPrice,
                priceStr: `${numericPrice.toLocaleString('en-US')}-COP`,
                image: img,
                // Existencias iniciales del producto nuevo (se ajustan con − / +)
                stock: 10,
                tipo: 'simple',
                popular: false
            });

            Store.resetNewProductForm();
            Store.setModal(null);
            showGlobalToast('¡Producto agregado con éxito!');
            return;
        }
    });

    // Accesos directos de teclado
    document.addEventListener('keydown', (e) => {
        // Cerrar modal con la tecla Escape
        if (e.key === 'Escape' && Store.activeModal) {
            detenerEscaner();
            Store.setModal(null);
        }
        // Enviar con tecla Enter en contraseñas o direcciones
        if (e.key === 'Enter') {
            if (e.target.id === 'admin-auth-password' || e.target.id === 'admin-auth-email') {
                const submitBtn = document.getElementById('btn-admin-auth-submit');
                if (submitBtn) submitBtn.click();
            }
            if (e.target.id === 'input-delivery-address') {
                const submitAddrBtn = document.getElementById('btn-submit-delivery-address');
                if (submitAddrBtn) submitAddrBtn.click();
            }
            if (e.target.closest('#form-cuenta-cliente')) {
                document.getElementById('btn-cuenta-cliente')?.click();
            }
            if (e.target.id === 'input-codigo-mesa') {
                document.getElementById('btn-unirse-mesa')?.click();
            }
        }
    });

    // Limpiar mensaje de error de contraseña al escribir
    app.addEventListener('input', (e) => {
        if (e.target.id === 'admin-auth-password' || e.target.id === 'admin-auth-email') {
            const errorMsg = document.getElementById('admin-auth-error');
            if (errorMsg) errorMsg.classList.add('hidden');
        }
    });
}

// Mesa por QR: solicitud, espera de aprobación, unirse con código y vigilancia del estado

const CODIGO_QR = /^[a-f0-9]{12}$/;
let lectorQr = null;
let vigilanciaMesa = null;

// Obtiene el código de la mesa desde el texto del QR, que es un enlace con ?mesa=
function codigoDesdeTexto(texto) {
    try {
        const codigo = new URL(texto, window.location.href).searchParams.get('mesa');
        if (codigo && CODIGO_QR.test(codigo)) return codigo;
    } catch {
        // No era un enlace
    }
    return CODIGO_QR.test(texto) ? texto : null;
}

// Pide la apertura de la mesa escaneada y muestra su estado
async function procesarCodigoMesa(codigo) {
    if (!CODIGO_QR.test(codigo || '')) {
        showGlobalToast('Ese QR no es de una mesa de Comiglori');
        return;
    }
    // Si ya tenemos esa mesa abierta en este celular, solo la mostramos
    if (Store.mesa && Store.mesa.codigoQr === codigo && ['Pendiente', 'Aprobada'].includes(Store.mesa.estado)) {
        Store.setModal('mesa_estado');
        return;
    }
    try {
        const respuesta = await solicitarMesa(codigo);
        if (respuesta.estado === 'Pendiente') {
            Store.guardarMesa({
                codigoQr: codigo,
                numero: respuesta.numero,
                token: respuesta.token,
                estado: 'Pendiente'
            });
            vigilarMesa();
        } else {
            Store.guardarMesa({
                codigoQr: codigo,
                numero: respuesta.numero,
                estado: 'Unirse',
                mensaje: respuesta.mensaje
            });
        }
        Store.setModal('mesa_estado');
    } catch (error) {
        showGlobalToast(error.message);
    }
}

// Consulta cada pocos segundos si Ventas aprobó la mesa o si ya se cerró
function vigilarMesa() {
    clearInterval(vigilanciaMesa);
    if (!Store.mesa || !Store.mesa.token) return;
    const revisar = async () => {
        const mesa = Store.mesa;
        if (!mesa || !mesa.token || !['Pendiente', 'Aprobada'].includes(mesa.estado)) {
            clearInterval(vigilanciaMesa);
            return;
        }
        try {
            const atencion = await consultarAtencion(mesa.token);
            if (atencion.estado === 'Aprobada' && mesa.estado !== 'Aprobada') {
                Store.guardarMesa({ ...mesa, estado: 'Aprobada', codigoAcceso: atencion.codigoAcceso });
                Store.setModal('mesa_estado');
            } else if (['Rechazada', 'Vencida', 'Cerrada'].includes(atencion.estado)) {
                const mensajes = {
                    Rechazada: 'Ventas no aprobó la mesa. Si estás sentado en ella, pide ayuda al personal.',
                    Vencida: 'Nadie respondió a tiempo. Escanea de nuevo el QR de tu mesa.',
                    Cerrada: 'La atención de esta mesa terminó. Gracias por visitarnos.'
                };
                Store.guardarMesa({ ...mesa, estado: 'Cerrada', token: null, mensaje: mensajes[atencion.estado] });
                Store.setModal('mesa_estado');
                clearInterval(vigilanciaMesa);
            }
        } catch {
            // Sin conexión: se intenta otra vez en la siguiente vuelta
        }
    };
    vigilanciaMesa = setInterval(revisar, 5000);
    revisar();
}

// Abre la cámara dentro de la página para leer el QR
function iniciarEscaner() {
    Store.setModal('escanear_qr');
    const error = (texto) => {
        const p = document.getElementById('escaner-error');
        if (p) {
            p.textContent = texto;
            p.classList.remove('hidden');
        }
    };
    if (typeof Html5Qrcode === 'undefined') {
        error('No se pudo cargar el lector. Escanea el QR con la cámara de tu celular.');
        return;
    }
    lectorQr = new Html5Qrcode('lector-qr');
    lectorQr.start({ facingMode: 'environment' }, { fps: 10, qrbox: 220 }, async (texto) => {
        await detenerEscaner();
        const codigo = codigoDesdeTexto(texto);
        if (codigo) procesarCodigoMesa(codigo);
        else {
            Store.setModal(null);
            showGlobalToast('Ese QR no es de una mesa de Comiglori');
        }
    }).catch(() => error('No se pudo usar la cámara. Revisa el permiso o escanea con la cámara de tu celular.'));
}

// Apaga la cámara si está encendida
async function detenerEscaner() {
    if (lectorQr) {
        try {
            if (lectorQr.isScanning) await lectorQr.stop();
            lectorQr.clear();
        } catch {
            // La cámara ya estaba apagada
        }
        lectorQr = null;
    }
}

// Datos del personal: Ventas ve mesas y pedidos, Cocina ve los pedidos en preparación
let actualizacionPersonal = null;

async function cargarDatosPersonal() {
    const pantalla = Store.currentScreen;
    if (!Store.sesion || !['sales', 'kitchen'].includes(pantalla)) {
        clearInterval(actualizacionPersonal);
        actualizacionPersonal = null;
        return;
    }
    try {
        let nuevos;
        if (pantalla === 'sales') {
            const [m, p] = await Promise.all([listarMesas(), listarPedidos(['Pendiente', 'Listo'])]);
            nuevos = { mesas: m.mesas, pedidos: p.pedidos, cargado: true };
        } else {
            const p = await listarPedidos(['En preparacion']);
            nuevos = { mesas: [], pedidos: p.pedidos, cargado: true };
        }
        // Solo se repinta si los datos cambiaron
        if (JSON.stringify(nuevos) !== JSON.stringify(Store.personal)) {
            Store.personal = nuevos;
            Store.notify();
        }
    } catch (error) {
        if (error.estado === 401) {
            Store.cerrarSesion();
            Store.setScreen('admin_auth');
            showGlobalToast('La sesión venció, ingresa de nuevo');
        }
    }
}

// Mientras Ventas o Cocina estén abiertas, los datos se actualizan cada 5 segundos
function vigilarPantallaPersonal() {
    const enPersonal = ['sales', 'kitchen'].includes(Store.currentScreen);
    if (enPersonal && !actualizacionPersonal) {
        Store.personal = { mesas: [], pedidos: [], cargado: false };
        cargarDatosPersonal();
        actualizacionPersonal = setInterval(cargarDatosPersonal, 5000);
    }
    if (!enPersonal && actualizacionPersonal) {
        clearInterval(actualizacionPersonal);
        actualizacionPersonal = null;
    }
}

// Arma el pedido del carrito con los datos que pide el servidor
function armarPedido() {
    const lineas = Store.cartItems.map(item => ({
        idProducto: Number(item.productoId),
        cantidad: item.qty,
        opciones: item.opciones || {},
        nota: item.details && item.details !== 'Sin detalles del usuario' ? item.details : null
    }));
    if (Store.mesa && Store.mesa.estado === 'Aprobada') {
        return { lineas, tokenMesa: Store.mesa.token, nombre: (Store.customerName || '').trim() };
    }
    return {
        lineas,
        tipo: Store.isDelivery ? 'Domicilio' : 'Recoger',
        direccion: Store.isDelivery ? Store.deliveryAddress : null
    };
}

// Notificaciones globales toast
function showGlobalToast(msg) {
    const existing = document.getElementById('global-toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'global-toast-notification';
    toast.className = 'fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-black text-white px-5 py-2.5 rounded-full ' +
        'border border-white/20 shadow-2xl animate-fade-in text-center select-none';
    const texto = document.createElement('span');
    texto.className = 'font-poppins font-bold text-xs';
    texto.textContent = msg;
    toast.appendChild(texto);
    document.body.appendChild(toast);

    setTimeout(() => {
        if (toast) toast.remove();
    }, 2200);
}

// Inicialización y suscripción del store
Store.subscribe(() => {
    renderApp();
});

function initApp() {
    Store.cargarSesion();
    Store.cargarMesa();
    renderApp();
    setupEvents();

    // La sesión guardada se confirma con el servidor; si el token no sirve, se cierra
    if (Store.sesion) {
        consultarPerfil().catch(error => {
            if (error.estado === 401) {
                Store.cerrarSesion();
                Store.setScreen('home');
            }
        });
    }

    // Si la mesa guardada sigue en curso, se vuelve a vigilar
    if (Store.mesa && Store.mesa.token) vigilarMesa();

    // QR escaneado con la cámara del celular: la página abre con ?mesa=código
    const codigoQr = new URLSearchParams(window.location.search).get('mesa');
    if (codigoQr) {
        window.history.replaceState(null, '', window.location.pathname);
        procesarCodigoMesa(codigoQr);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

})();
