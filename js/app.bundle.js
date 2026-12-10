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

// Convierte un producto de la API al formato que usan las pantallas
const desdeApi = (p) => ({
    id: String(p.id),
    name: p.nombre,
    title: p.nombre,
    category: p.categoria,
    idCategoria: p.idCategoria,
    subcategory: p.subcategoria || '',
    price: p.precio,
    priceStr: precioCOP(p.precio),
    image: p.imagen,
    stock: p.stock,
    tipo: p.tipo.toLowerCase(),
    popular: false,
    description: p.descripcion || '',
    activo: p.activo
});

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
        image: './assets/productos/empanada.jpg',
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
        image: './assets/productos/empanada.jpg',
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
    // Pedido que Cocina tocó en la cola; sin elegir, el actual es el más antiguo
    pedidoDeCocina: null,
    // Lista que Ventas está viendo: pendientes, mesas o listos
    pestanaVentas: 'pendientes',

    // Lista dinámica de categorías
    categories: [...CATEGORIES],

    // Inventario del Administrador: lo que devuelve el servidor, con los productos inhabilitados
    inventario: { productos: [], categorias: [], imagenes: [], intentado: false, cargado: false, error: null },

    // Formulario de producto: con id edita, sin id crea
    productoForm: { id: null, valores: {}, errores: {}, enviando: false },

    // Estado del modal de personalización de producto
    productModal: {
        quantity: 1,
        addons: { queso: 0, carne: 0 },
        tipo: 'Aliñada',
        tamano: 'Mediano',
        note: ''
    },

    // Catálogo activo de productos
    products: [...INITIAL_PRODUCTS],

    // Elementos en el carrito de compras
    cartItems: [],

    // Reportes del Administrador: las ventas de hoy y las del filtro; desde y hasta son del rango
    reportes: { filtro: 'Mes', desde: '', hasta: '', hoy: null, periodo: null, intentado: false, error: null },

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
        this.notify();
    },

    // Abrir el formulario de producto, vacío para crear o con los datos del producto para editar
    abrirFormularioProducto(producto = null) {
        const vacio = {
            nombre: '', descripcion: '', subcategoria: '', tipo: 'Simple', precio: '', stock: '0', imagen: '',
            idCategoria: ''
        };
        this.productoForm = {
            id: producto ? Number(producto.id) : null,
            valores: producto ? {
                nombre: producto.name,
                descripcion: producto.description,
                subcategoria: producto.subcategory,
                tipo: producto.tipo.charAt(0).toUpperCase() + producto.tipo.slice(1),
                precio: String(producto.price),
                stock: String(producto.stock),
                imagen: producto.image,
                idCategoria: String(producto.idCategoria)
            } : vacio,
            errores: {},
            enviando: false
        };
        this.setModal('product_form');
    },

    // Abrir el modal de opciones de un producto
    openProductModal(product) {
        this.selectedProduct = product;
        this.productModal = {
            quantity: 1,
            addons: { queso: 0, carne: 0 }, tipo: 'Aliñada', tamano: 'Mediano',
            note: ''
        };
        this.setModal('product_options');
    },

    // Sumar o restar un añadido, entre 0 y el máximo
    cambiarAnadido(clave, delta) {
        const addons = this.productModal?.addons;
        if (!addons || addons[clave] === undefined) return;
        addons[clave] = Math.min(this.MAX_ANADIDO, Math.max(0, addons[clave] + delta));
        this.notify();
    },

    // Incrementar o decrementar la cantidad en el modal de producto
    updateProductModalQty(delta) {
        if (!this.productModal) {
            this.productModal = {
                quantity: 1,
                addons: { queso: 0, carne: 0 },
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
                addons: { queso: 0, carne: 0 },
                tipo: 'Aliñada',
                tamano: 'Mediano',
                note: ''
            };
        }
        this.productModal.quantity = 1;
        this.productModal.addons = { queso: 0, carne: 0 };
        this.notify();
    },

    // Opciones de "¿Cómo lo quieres?" según el tipo de producto
    TIPOS_AREPA: [
        { nombre: 'Aliñada', ajuste: 0, imagen: './assets/productos/arepa-alinada.jpg' },
        { nombre: 'Simple', ajuste: -200, imagen: './assets/productos/arepa-simple.jpg' }
    ],
    MAX_ANADIDO: 5,
    ANADIDOS: [
        {
            clave: 'carne', nombre: 'Carne extra', precio: 1000, etiqueta: '+Carne',
            imagen: './assets/productos/arepa-carne.jpg'
        },
        {
            clave: 'queso', nombre: 'Queso extra', precio: 500, etiqueta: '+Queso',
            imagen: './assets/productos/arepa-queso.jpg'
        }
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
                const cantidad = m.addons[a.clave];
                if (cantidad) {
                    precio += a.precio * cantidad;
                    etiquetas.push(`${a.etiqueta} x${cantidad}`);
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
            ? { tipo: m.tipo, adicionales: { ...m.addons } }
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
        // Un mensaje por campo cuando el servidor rechaza un formulario
        error.errores = datos.errores;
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
 * Consulta las ventas entre dos fechas. Solo para el Administrador.
 * @param {string} desde Primer día, AAAA-MM-DD
 * @param {string} hasta Último día, AAAA-MM-DD
 * @returns {Promise<{ingresos: number, pedidos: number, unidades: number, masVendidos: object[]}>} Reporte
 */
function consultarVentas(desde, hasta) {
    return llamarApi(`/reportes/ventas?desde=${desde}&hasta=${hasta}`);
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
 * Cambia el estado de un pedido. Para enviarlo a cocina se usa confirmarPago.
 * @param {number} id Número del pedido
 * @param {'rechazar'|'listo'|'entregar'} accion Acción a realizar
 * @returns {Promise<object>} Mensaje del servidor
 */
function cambiarEstadoPedido(id, accion) {
    return llamarApi(`/pedidos/${id}/estado`, { metodo: 'PATCH', cuerpo: { accion } });
}

/**
 * Ventas confirma el pago: nace el comprobante y el pedido pasa a cocina.
 * @param {number} id Número del pedido
 * @param {{metodoPago: string, valorRecibido?: string}} pago Método y, en efectivo, el valor recibido
 * @returns {Promise<{mensaje: string, comprobante: object}>} Mensaje y comprobante
 */
function confirmarPago(id, pago) {
    return llamarApi(`/pedidos/${id}/pago`, { metodo: 'POST', cuerpo: pago });
}

/**
 * Consulta el menú público: solo los productos activos.
 * @returns {Promise<{productos: object[]}>} Productos con su categoría
 */
function listarProductos() {
    return llamarApi('/productos');
}

/**
 * Consulta todos los productos, también los inhabilitados. Solo para el Administrador.
 * @returns {Promise<{productos: object[]}>} Productos con su estado
 */
function listarProductosGestion() {
    return llamarApi('/productos/gestion');
}

/**
 * Lista las categorías del menú.
 * @returns {Promise<{categorias: {id: number, nombre: string}[]}>} Categorías activas
 */
function listarCategorias() {
    return llamarApi('/productos/categorias');
}

/**
 * Lista las imágenes que se pueden asignar a un producto.
 * @returns {Promise<{imagenes: string[]}>} Rutas de las imágenes
 */
function listarImagenesProducto() {
    return llamarApi('/productos/imagenes');
}

/**
 * Registra un producto nuevo.
 * @param {object} datos Nombre, descripción, subcategoría, tipo, precio, stock, imagen e idCategoria
 * @returns {Promise<{producto: object}>} El producto creado
 */
function crearProducto(datos) {
    return llamarApi('/productos', { metodo: 'POST', cuerpo: datos });
}

/**
 * Reemplaza los datos de un producto.
 * @param {number} id Identificador del producto
 * @param {object} datos Los mismos campos que al crearlo
 * @returns {Promise<{producto: object}>} El producto actualizado
 */
function actualizarProducto(id, datos) {
    return llamarApi(`/productos/${id}`, { metodo: 'PUT', cuerpo: datos });
}

/**
 * Suma o resta existencias de un producto.
 * @param {number} id Identificador del producto
 * @param {number} delta Unidades a sumar o, si es negativo, a restar
 * @returns {Promise<{producto: object}>} El producto con su stock nuevo
 */
function cambiarStockProducto(id, delta) {
    return llamarApi(`/productos/${id}/stock`, { metodo: 'PATCH', cuerpo: { delta } });
}

/**
 * Habilita o inhabilita un producto del menú.
 * @param {number} id Identificador del producto
 * @param {boolean} activo true para mostrarlo en el menú
 * @returns {Promise<{producto: object}>} El producto con su estado nuevo
 */
function cambiarEstadoProducto(id, activo) {
    return llamarApi(`/productos/${id}/estado`, { metodo: 'PATCH', cuerpo: { activo } });
}

/**
 * Borra un producto que nunca se vendió.
 * @param {number} id Identificador del producto
 * @returns {Promise<object>} Mensaje del servidor
 */
function eliminarProducto(id) {
    return llamarApi(`/productos/${id}`, { metodo: 'DELETE' });
}


// ===== components/uiComponents.js =====




// Componentes reutilizables de la interfaz de Comiglori
/**
 * Hora corta de un pedido, como en el diseño: 3:50pm.
 * @param {string} fecha Fecha del pedido
 * @returns {string} Hora
 */
function horaCorta(fecha) {
    return new Date(fecha)
        .toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
        .replace(/\s/g, '')
        .toLowerCase();
}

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
            dark: 'bg-[#3B1513] hover:bg-[#2d100e]',
            white: 'bg-white hover:bg-[#f1f1f1] !text-black'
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

    // Pedido por aceptar: foto del primer producto, datos del cliente y los botones al lado
    PendingOrderCard({ order }) {
        const [primera, ...resto] = order.lineas;
        const mas = resto.length ? ` y ${resto.length} más` : '';
        const destinos = {
            Mesa: `Mesa ${order.mesa}, sin envío`,
            Domicilio: esc(order.direccion_entrega),
            Recoger: 'Para recoger'
        };
        const lineas = order.lineas.map(l => {
            const detalle = [resto.length ? l.nombre_producto : '', l.opciones].filter(Boolean).join(', ');
            const nota = l.nota ? `<span class="block text-[#B23A12]">Nota: ${esc(l.nota)}</span>` : '';
            return `<li>${l.cantidad} x ${esc(detalle || l.nombre_producto)}${nota}</li>`;
        }).join('');
        const boton = (label, accion, variant) => UI.Button({
            label,
            variant,
            size: 'sm',
            attrs: `data-pedido-accion="${accion}" data-pedido-id="${order.id_pedido}"`,
            extraClasses: 'w-[110px] lg:w-[130px]'
        });
        return `
            <article data-sales-order-id="${order.id_pedido}"
                class="w-[300px] lg:w-[400px] bg-[#EFE9E7] rounded-[36px] border-[2.5px] border-black p-5
                    shadow-[0_8px_20px_rgba(0,0,0,0.35)] flex flex-col gap-1 flex-shrink-0 snap-start
                    font-poppins text-black text-[15px] lg:text-[18px]">
                <div class="flex items-start justify-between gap-3 mb-1">
                    <img src="${esc(primera.imagen)}" alt="" class="w-[140px] lg:w-[170px] h-[90px] lg:h-[104px]
                        object-cover rounded-[14px]" />
                    <div class="flex flex-col gap-2">
                        ${boton('Aceptar', 'aceptar', 'orange')}
                        ${boton('Rechazar', 'rechazar', 'dark')}
                    </div>
                </div>
                <div>${UI.Tag({ text: order.tipo_pedido })}</div>
                <h3 class="font-bold text-[19px] lg:text-[24px] leading-tight">
                    ${esc(primera.nombre_producto)}${mas}</h3>
                <p class="font-bold text-[#EE5622]">Pedido ${order.id_pedido}</p>
                <p>Cliente: ${esc(order.nombre_cliente)}</p>
                <p>${horaCorta(order.fecha)}</p>
                <ul>${lineas}</ul>
                <p>${destinos[order.tipo_pedido]}</p>
                <p class="font-bold">Total: ${precioCOP(order.total)}</p>
            </article>
        `;
    },

    // Tarjeta de pedido listo para Ventas: se marca como entregado
    SalesOrderCard({ order }) {
        const destino = order.tipo_pedido === 'Mesa'
            ? `Mesa ${order.mesa}`
            : order.tipo_pedido === 'Domicilio' ? `Domicilio: ${esc(order.direccion_entrega)}` : 'Para recoger';
        const hora = horaCorta(order.fecha);
        const acciones = UI.Button({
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
                    ${UI.Tag({ text: 'Listo' })}
                </header>
                <p class="font-poppins font-bold text-[15px] text-[#EE5622]">${destino}</p>
                ${UI.LineasPedido({ lineas: order.lineas })}
                <p class="font-poppins font-bold text-[16px] text-black">Total: ${precioCOP(order.total)}</p>
                <div class="flex gap-2">${acciones}</div>
            </article>
        `;
    },

    // Tarjeta de la cola de cocina: foto, producto y hora; al tocarla queda como pedido actual
    KitchenCard({ order, elegido }) {
        const [primera, ...resto] = order.lineas;
        const mas = resto.length ? ` y ${resto.length} más` : '';
        const hora = horaCorta(order.fecha);
        return `
            <button type="button" data-pedido-elegir="${order.id_pedido}" aria-pressed="${elegido}"
                class="w-[220px] lg:w-[300px] bg-[#EFE9E7] rounded-[28px] border-[2.5px] border-black p-2.5 text-left
                    shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col flex-shrink-0 snap-start cursor-pointer
                    ${elegido ? 'outline outline-[6px] outline-white' : ''}">
                <img src="${esc(primera.imagen)}" alt="" class="w-full h-[130px] lg:h-[180px] object-cover
                    rounded-[20px]" />
                <span class="font-poppins font-bold text-black text-[16px] lg:text-[20px] leading-tight mt-2 px-1">
                    ${esc(primera.nombre_producto)}${mas}</span>
                <span class="font-poppins font-bold text-[#EE5622] text-[15px] lg:text-[18px] px-1">${hora}</span>
            </button>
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

    // Campo de formulario con su etiqueta y su mensaje de error; el control se arma afuera
    CampoFormulario({ id, etiqueta, control, error = '' }) {
        return `
            <div class="mb-3">
                <label for="${id}" class="block font-poppins font-bold text-[14px] text-black mb-1">
                    ${esc(etiqueta)}
                </label>
                ${control}
                ${error ? `
                    <p id="${id}-error" role="alert"
                        class="font-poppins text-[12.5px] font-semibold text-[#B91C1C] mt-1">${esc(error)}</p>
                ` : ''}
            </div>
        `;
    },

    // Tarjeta de inventario: stock con − y +, y botones para editar, inhabilitar y eliminar
    InventoryCard({ product, deleteMode = false, stockCritico }) {
        const critico = (product.stock ?? 0) <= stockCritico;
        const inactivo = product.activo === false;
        const mas = 'w-[22px] h-[22px] rounded-full bg-[#EE5622] border border-white text-white text-[13px] ' +
            'font-bold leading-none flex items-center justify-center active:scale-90';
        const accion = 'h-[26px] px-2.5 rounded-full border-[1.5px] border-black font-poppins font-bold ' +
            'text-[11.5px] leading-none cursor-pointer active:scale-95 transition-transform';
        return `
            <article data-inventory-prod-id="${esc(product.id)}"
                class="w-full max-w-[200px] lg:max-w-[240px] bg-[#EFE9E7] rounded-[18px] border-[2.5px] border-black
                    overflow-hidden shadow-md relative flex flex-col select-none ${inactivo ? 'opacity-60' : ''}">
                <div class="w-full h-[100px] lg:h-[130px] bg-white border-b border-black/10 overflow-hidden
                    flex-shrink-0">
                    <img src="${esc(product.image)}" alt="${esc(product.title)}" class="w-full h-full object-cover" />
                </div>
                <div class="p-2.5 flex flex-col justify-between flex-1 relative">
                    <h3 class="text-[14px] lg:text-[16px] font-bold font-poppins text-black truncate
                        leading-snug">${esc(product.title)}</h3>
                    ${inactivo ? `
                        <p class="text-[11.5px] font-poppins font-bold text-[#541B17] leading-none">Inhabilitado</p>
                    ` : ''}
                    <p class="text-[12.5px] lg:text-[14px] font-bold font-poppins text-[#EE5622] mt-0.5
                        leading-none">${esc(product.priceStr)}</p>
                    <div class="mt-2 self-start inline-flex items-center gap-1.5 rounded-full border-[1.5px]
                        border-white px-1 py-0.5 ${critico ? 'bg-[#DC2626]' : 'bg-black'}"
                            title="${critico ? 'Stock crítico' : 'Existencias'}">
                        <button type="button" data-stock-id="${esc(product.id)}" data-stock-delta="-1"
                            class="${mas}" aria-label="Restar una unidad">−</button>
                        <span class="font-poppins font-semibold text-white text-[11.5px]
                            whitespace-nowrap">Stock: ${product.stock ?? 0}</span>
                        <button type="button" data-stock-id="${esc(product.id)}" data-stock-delta="1"
                            class="${mas}" aria-label="Sumar una unidad">+</button>
                    </div>
                    <div class="mt-2 flex flex-wrap gap-1.5">
                        <button type="button" data-edit-product-id="${esc(product.id)}"
                            class="${accion} bg-white text-black">Editar</button>
                        <button type="button" data-toggle-product-id="${esc(product.id)}"
                            data-activar="${inactivo}" class="${accion} bg-white text-black">
                            ${inactivo ? 'Habilitar' : 'Inhabilitar'}
                        </button>
                        ${deleteMode ? `
                            <button type="button" data-delete-product-id="${esc(product.id)}"
                                class="${accion} bg-[#581E19] text-white">Eliminar</button>
                        ` : ''}
                    </div>
                </div>
            </article>
        `;
    },

    // Menú desplegable para elegir una opción
    Dropdown({ id, options, selected, open = false, optionAttr, rotulo = opt => opt }) {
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
                                <span>${rotulo(opt)}</span>
                                ${selected === opt ? Icons.check('w-3.5 h-3.5') : ''}
                            </button>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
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


// ===== components/modals/aviso.js =====
// Color y dibujo del icono de cada tipo de aviso
const ICONOS_DE_AVISO = {
    ok: ['bg-[#16A34A]', '<path d="M10 25l10 10 19-21"/>'],
    no: ['bg-[#DC2626]', '<path d="M13 13l22 22M35 13L13 35"/>'],
    espera: ['bg-[#EE5622]', '<circle cx="24" cy="24" r="17"/><path d="M24 14v11l8 5"/>'],
    cocina: [
        'bg-[#EE5622]',
        '<path d="M11 23h26v12a6 6 0 0 1-6 6H17a6 6 0 0 1-6-6z"/>' +
            '<path d="M5 27h6M37 27h6M8 23h32M19 15c-3-3 3-5 0-9M29 15c-3-3 3-5 0-9"/>'
    ]
};

/**
 * Círculo de color con el dibujo del aviso.
 * @param {'ok'|'no'|'espera'|'cocina'} tipo Qué se está avisando
 * @returns {string} HTML
 */
function iconoDeAviso(tipo) {
    const [color, dibujo] = ICONOS_DE_AVISO[tipo];
    return `
        <span class="${color} w-[88px] h-[88px] shrink-0 self-center rounded-full border-[3px] border-black flex
            items-center justify-center">
            <svg viewBox="0 0 48 48" class="w-[52px] h-[52px]" fill="none" stroke="#fff" stroke-width="3.5"
                stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dibujo}</svg>
        </span>`;
}

/**
 * Marco común de los avisos de mesa y pedido.
 * @param {string} contenido HTML de adentro
 * @param {boolean} [centrado] Texto al centro, para los avisos con icono
 * @returns {string} HTML
 */
function ventanaDeAviso(contenido, centrado = false) {
    return `
        <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4
            select-none" role="dialog" aria-modal="true">
            <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                aria-label="Cerrar" data-modal-close="true"></button>
            <div class="relative w-full max-w-[360px] bg-[#F7F7F7] rounded-[32px] border-[2.5px] border-black p-6
                shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col gap-4 z-10 ${centrado ? 'text-center' : ''}">
                ${contenido}
            </div>
        </div>
    `;
}

/**
 * Título con su línea naranja.
 * @param {string} texto Título
 * @returns {string} HTML
 */
function tituloDeAviso(texto) {
    return `
        <h2 class="font-poppins font-extrabold text-black text-[24px] tracking-tight leading-tight">${texto}</h2>
        <div class="w-[150px] h-[5px] bg-[#EE5622] rounded-full -mt-2"></div>
    `;
}

/**
 * Título centrado de un aviso con icono.
 * @param {string} texto Título
 * @returns {string} HTML
 */
function tituloCentrado(texto) {
    return `<h2 class="font-bagel text-black text-[28px] leading-tight">${texto}</h2>`;
}

/**
 * Párrafo de un aviso.
 * @param {string} texto Contenido
 * @returns {string} HTML
 */
function parrafoDeAviso(texto) {
    return `<p class="font-poppins text-[15px] text-black leading-snug">${texto}</p>`;
}


// ===== components/modals/mesa.js =====




/**
 * Campo para unirse a la mesa con el código de 4 dígitos.
 * @returns {string} HTML
 */
function campoDeCodigoDeMesa() {
    return `
            <form class="flex gap-2" onsubmit="return false">
                <label for="input-codigo-mesa" class="sr-only">Código de 4 dígitos</label>
                <input id="input-codigo-mesa" type="text" inputmode="numeric" maxlength="4" placeholder="0000"
                    class="flex-1 min-w-0 h-[50px] bg-white rounded-[16px] border-[2.5px] border-black px-4 font-bagel
                        text-[24px] tracking-[0.4em] text-center focus:outline-none focus:border-[#EE5622]" />
                ${UI.Button({ label: 'Unirme', size: 'sm', attrs: 'id="btn-unirse-mesa"', extraClasses: 'px-5 shrink-0' })}
            </form>
            <p id="mesa-error" role="alert" class="hidden font-poppins text-[13px] text-[#B23A12] font-semibold"></p>
        `;
}

// Contenido de la ventana según el estado de la mesa; cada función recibe la mesa del cliente
const VISTAS_DE_MESA = {
    Pendiente(m) {
        return `
                ${iconoDeAviso('espera')}
                ${tituloCentrado(`Mesa ${m.numero}`)}
                ${parrafoDeAviso(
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
            `;
    },
    Aprobada(m) {
        return `
                ${iconoDeAviso('ok')}
                ${tituloCentrado(`Mesa ${m.numero} abierta`)}
                ${parrafoDeAviso(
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
            `;
    },
    Unirse(m) {
        return `
                ${tituloDeAviso(`Mesa ${m.numero}`)}
                ${parrafoDeAviso(esc(
                    m.mensaje || 'Esta mesa ya está abierta. ' +
                        'Escribe el código de 4 dígitos que tiene tu acompañante.'
                ))}
                ${campoDeCodigoDeMesa()}
            `;
    },
    Cerrada(m) {
        return `
                ${iconoDeAviso('no')}
                ${tituloCentrado('Tu mesa se cerró')}
                ${parrafoDeAviso(esc(
                    m.mensaje || 'La atención de esta mesa terminó. ' +
                        'Si sigues en el restaurante, escanea de nuevo el QR.'
                ))}
                ${UI.Button({
                    label: 'Entendido',
                    size: 'sm',
                    attrs: 'data-olvidar-mesa="true"',
                    extraClasses: 'w-full'
                })}
            `;
    }
};

// Ventanas para pedir y para abrir la mesa
const MODALES_DE_MESA = {
    /**
     * Para pedir hace falta una mesa abierta o una cuenta de cliente.
     * @returns {string} HTML
     */
    pedir_requisito() {
        return ventanaDeAviso(`
            ${tituloDeAviso('¿Cómo quieres pedir?')}
            ${parrafoDeAviso('Puedes ver el menú sin registrarte. Para enviar el pedido elige una opción:')}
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
    },

    /**
     * Cámara para leer el QR de la mesa.
     * @returns {string} HTML
     */
    escanear_qr() {
        return ventanaDeAviso(`
            ${tituloDeAviso('Escanea el QR de tu mesa')}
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
    },

    /**
     * Estado de la mesa del cliente después de escanear.
     * @returns {string} HTML
     */
    mesa_estado() {
        const m = Store.mesa;
        if (!m) return '';
        const vista = Object.hasOwn(VISTAS_DE_MESA, m.estado) ? m.estado : 'Cerrada';
        return ventanaDeAviso(VISTAS_DE_MESA[vista](m), vista !== 'Unirse');
    }
};


// ===== components/modals/producto.js =====



/**
 * Clases de una opción de "¿Cómo lo quieres?".
 * @param {boolean} activo Si está elegida
 * @returns {string} Clases CSS
 */
function claseDeChip(activo) {
    return 'h-[34px] px-4 rounded-full border-[2px] border-black font-poppins font-semibold ' +
        'text-[13px] cursor-pointer transition-all active:scale-95 ' +
        (activo ? 'bg-[#EE5622] text-white' : 'bg-white text-black');
}

/**
 * Etiquetas de lo que lleva el producto.
 * @param {string[]} etiquetas Opciones elegidas
 * @param {number} cantidad Unidades
 * @returns {string} HTML
 */
function etiquetasElegidas(etiquetas, cantidad) {
    return `${etiquetas.map(t => `<span class="inline-flex items-center h-[22px] bg-[#EE5622] text-white
                            text-[11.5px] font-poppins font-semibold px-2.5 rounded-full">${t}</span>`).join('')}
                        <span class="inline-flex items-center h-[22px] bg-[#EE5622] text-white text-[11.5px]
                            font-poppins font-semibold px-2.5 rounded-full">x${cantidad}</span>`;
}

/**
 * Fila con foto, nombre, lo que cuesta y su control a la derecha o debajo.
 * @param {{imagen: string, nombre: string, nota: string, extra?: string, control?: string}} datos Contenido
 * @returns {string} HTML
 */
function filaConFoto({ imagen, nombre, nota, extra = '', control = '' }) {
    return `
        <span class="flex items-center gap-3 w-full text-left">
            <img src="${imagen}" alt="" class="w-[80px] h-[76px] shrink-0 object-cover rounded-[18px]
                border-[1.5px] border-black" />
            <span class="flex-1 font-poppins text-black">
                <span class="block font-semibold text-[15px]">${nombre}</span>
                <span class="block text-[12.5px] text-[#555]">${nota}</span>
                ${extra}
            </span>
            ${control}
        </span>
    `;
}

/**
 * Texto de lo que suma o resta una opción.
 * @param {number} valor Pesos
 * @returns {string} "+500 COP", "-200 COP" o "Incluida"
 */
function textoDeAjuste(valor) {
    if (!valor) return 'Incluida';
    return `${valor > 0 ? '+' : ''}${valor.toLocaleString('en-US')} COP`;
}

/**
 * Botones de - y + de un añadido.
 * @param {{clave: string, nombre: string}} anadido Añadido
 * @param {number} cantidad Veces elegido
 * @returns {string} HTML
 */
function cantidadDeAnadido({ clave, nombre }, cantidad) {
    const boton = (delta, texto, accion) => `
        <button type="button" data-addon="${clave}" data-addon-delta="${delta}" aria-label="${accion} ${nombre}"
            class="w-[34px] h-[30px] rounded-full bg-[#EE5622] text-white font-bold cursor-pointer
                active:scale-95">${texto}</button>`;
    return `
        <span class="mt-1 inline-flex items-center gap-2 font-poppins font-bold text-[14px]">
            ${boton(-1, '-', 'Quitar')}<span class="w-4 text-center">${cantidad}</span>${boton(1, '+', 'Agregar')}
        </span>`;
}

/**
 * Tipo de arepa y añadidos; vacío si el producto no es una arepa.
 * @param {object} p Producto
 * @param {object} state Opciones elegidas
 * @returns {string} HTML
 */
function opcionesDeArepa(p, state) {
    if (p.tipo !== 'arepa') return '';
    const marca = activo => `
        <span aria-hidden="true" class="w-[26px] h-[26px] shrink-0 rounded-[8px] border-[2px] border-black flex
            items-center justify-center font-bold text-white ${activo ? 'bg-[#EE5622]' : 'bg-white'}">
            ${activo ? '✓' : ''}</span>`;
    const tipos = Store.TIPOS_AREPA.map(t => `
        <button type="button" data-set-option="tipo" data-value="${t.nombre}"
            aria-pressed="${state.tipo === t.nombre}" class="cursor-pointer">
            ${filaConFoto({
                imagen: t.imagen,
                nombre: t.nombre,
                nota: textoDeAjuste(t.ajuste),
                control: marca(state.tipo === t.nombre)
            })}
        </button>`).join('');
    const anadidos = Store.ANADIDOS.map(a => filaConFoto({
        imagen: a.imagen,
        nombre: a.nombre,
        nota: textoDeAjuste(a.precio),
        extra: cantidadDeAnadido(a, state.addons[a.clave])
    })).join('');
    return `
        <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Tipo de arepa</h3>
        <div class="flex flex-col gap-2.5 mb-3">${tipos}</div>
        <h3 class="font-poppins font-bold text-[17px] text-black mb-2">Añadidos</h3>
        <div class="flex flex-col gap-2.5 mb-3">${anadidos}</div>
    `;
}

/**
 * Desplegable de tamaños con lo que suma o resta cada uno; vacío si el producto no es una bebida.
 * @param {object} p Producto
 * @param {object} state Opciones elegidas
 * @returns {string} HTML
 */
function opcionesDeBebida(p, state) {
    if (p.tipo !== 'bebida') return '';
    const rotulo = nombre => {
        const { ajuste } = Store.TAMANOS.find(t => t.nombre === nombre);
        if (!ajuste) return nombre;
        return `${nombre} (${ajuste > 0 ? '+' : ''}${ajuste.toLocaleString('en-US')})`;
    };
    return `
                        <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Tamaño</h3>
                        <div class="mb-3 ${state.tamanoAbierto ? 'min-h-[180px]' : ''}">
                            ${UI.Dropdown({
                                id: 'btn-toggle-tamano',
                                options: Store.TAMANOS.map(t => t.nombre),
                                selected: state.tamano,
                                open: state.tamanoAbierto,
                                optionAttr: 'data-set-option="tamano" data-value',
                                rotulo
                            })}
                        </div>
                    `;
}

/**
 * Botones para cambiar la cantidad.
 * @param {number} cantidad Unidades
 * @returns {string} HTML
 */
function selectorDeCantidad(cantidad) {
    return `<h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">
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
                            Cantidad: ${cantidad}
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
                    </div>`;
}

/**
 * Campo del mensaje para cocina.
 * @param {string} nota Texto ya escrito
 * @returns {string} HTML
 */
function notaParaCocina(nota) {
    return `<h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">
                        Detalles
                    </h3>

                    <input
                        id="modal-kitchen-note"
                        type="text"
                        value="${esc(nota || '')}"
                        placeholder="Mensaje para cocina"
                        class="w-full h-[44px] shrink-0 bg-white border-[1.5px] border-black rounded-full px-4
                            font-poppins
                            text-[14px] text-black placeholder-[#9E9E9E] outline-none shadow-sm focus:border-[#EE5622]
                            mb-4"
                    />`;
}

/**
 * Total del producto y botón para agregarlo.
 * @param {string} total Precio ya formateado
 * @returns {string} HTML
 */
function barraDeTotal(total) {
    return `<div class="sticky bottom-0 shrink-0 w-full bg-[#1A1A1A] text-white rounded-[24px] p-3.5 pl-5
                        pr-3 flex items-center justify-between shadow-xl select-none">
                        <div class="flex flex-col">
                            <span class="font-poppins text-[12px] text-[#A0A0A0] block leading-tight">total:</span>
                            <span class="font-poppins font-bold text-[18px] text-white block leading-tight mt-0.5">
                                ${total}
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
                    </div>`;
}

// Ventana de personalización del producto
const MODALES_DE_PRODUCTO = {
    /**
     * Modal 1: personalización de producto.
     * @returns {string} HTML
     */
    product_options() {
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

        return `
            <div id="modal-product-options-overlay" class="fixed inset-0 bg-black/60 z-50 flex items-center
                justify-center p-4 select-none">
                <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                    aria-label="Cerrar" data-modal-close="true"></button>
                <div data-conserva-scroll
                    class="relative w-full max-w-[362px] max-h-[92vh] overflow-y-auto no-scrollbar bg-[#EFE9E7]
                    rounded-[28px] border-[2px] border-black p-5 pt-6 pb-5 shadow-2xl flex flex-col z-10">

                    <h2 class="font-poppins font-bold text-[25px] text-[#EE5622] leading-tight
                        mb-1">¿Cómo lo quieres?</h2>
                    <p class="font-poppins font-semibold text-[15px] text-black mb-2.5">${esc(p.title)}</p>

                    <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Ahora tienes:</h3>
                    <div class="flex flex-wrap items-center gap-1.5 mb-3">
                        ${etiquetasElegidas(etiquetas, state.quantity)}
                    </div>

                    ${selectorDeCantidad(state.quantity)}

                    ${opcionesDeArepa(p, state)}

                    ${opcionesDeBebida(p, state)}

                    ${notaParaCocina(state.note)}

                    ${barraDeTotal(totalFormatted)}

                </div>
            </div>
        `;
    }
};


// ===== components/modals/pedido.js =====


/**
 * Mesa y nombre, o si el pedido es a domicilio o para recoger.
 * @param {boolean} enMesa Si la mesa está abierta
 * @param {boolean} conEnvio Si se cobra domicilio
 * @returns {string} HTML
 */
function datosDeEntrega(enMesa, conEnvio) {
    return enMesa ? `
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
                    `;
}

/**
 * Un producto del carrito con su precio y sus opciones.
 * @param {object} item Línea del carrito
 * @returns {string} HTML
 */
function lineaDeFactura(item) {
    return `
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
                        `;
}

/**
 * Renglón del costo de envío; vacío si no hay domicilio.
 * @param {boolean} conEnvio Si se cobra domicilio
 * @returns {string} HTML
 */
function lineaDeEnvio(conEnvio) {
    return conEnvio ? `
                            <div class="flex flex-col w-full select-none pt-1">
                                <div class="flex items-center justify-between font-poppins text-[15px] sm:text-[16px]
                                    text-black font-medium leading-tight">
                                    <span class="truncate pr-2">Envío: &nbsp; <span class="font-normal text-[14px]
                                        text-gray-700">${esc(Store.deliveryAddress)}</span></span>
                                    <span class="font-normal flex-shrink-0">2,000</span>
                                </div>
                                <div class="h-[4.5px] w-[70%] max-w-[220px] bg-[#9CA3AF] rounded-full mt-1 mb-1"></div>
                            </div>
                        ` : '';
}

// Ventanas del domicilio y la factura
const MODALES_DE_PEDIDO = {
    /**
     * Modal 2: pregunta de domicilio.
     * @returns {string} HTML
     */
    delivery_question() {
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
    },

    /**
     * Modal 3: ingreso de dirección de domicilio.
     * @returns {string} HTML
     */
    delivery_address() {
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
    },

    /**
     * Modal 4: factura y resumen del pedido.
     * @returns {string} HTML
     */
    order_invoice() {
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

                    ${datosDeEntrega(enMesa, conEnvio)}

                    <div class="w-full space-y-3 mb-2">
                        ${Store.cartItems.map(lineaDeFactura).join('')}

                        ${lineaDeEnvio(conEnvio)}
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
};


// ===== components/modals/formularioProducto.js =====



// Imagen transparente para la vista previa mientras no se elige ninguna foto
const IMAGEN_VACIA = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

// Estilo de los campos de una línea del formulario de producto
const CLASE_DE_ENTRADA = 'w-full h-[42px] bg-white border-[2px] border-black rounded-full px-4 font-poppins ' +
    'text-[14px] text-black placeholder:text-[#9E9E9E] focus:outline-none shadow-sm';

/**
 * Atributos de accesibilidad de un campo rechazado.
 * @param {object} errores Un mensaje por campo
 * @param {string} campo Nombre del campo
 * @returns {string} Atributos, o vacío
 */
function atributosDeError(errores, campo) {
    return errores[campo]
        ? `aria-invalid="true" aria-describedby="pf-${campo}-error"`
        : '';
}

/**
 * Opciones de un select con la actual marcada.
 * @param {Array} lista Pares de valor y texto
 * @param {*} actual Valor elegido
 * @returns {string} HTML
 */
function opcionesDeLista(lista, actual) {
    return lista.map(([valor, texto]) => `
            <option value="${esc(valor)}" ${String(valor) === String(actual) ? 'selected' : ''}>${esc(texto)}</option>
        `).join('');
}

/**
 * Nombre del archivo sin carpeta ni extensión.
 * @param {string} ruta Ruta de la imagen
 * @returns {string} Nombre de la imagen
 */
function nombreDeImagen(ruta) {
    return ruta.split('/').pop().replace(/\.(jpg|png)$/i, '');
}

/**
 * Nombre, descripción, categoría y subcategoría.
 * @param {object} v Valores escritos
 * @param {object} errores Un mensaje por campo
 * @param {object[]} categorias Categorías
 * @returns {string} HTML
 */
function camposDeDescripcion(v, errores, categorias) {
    return `${UI.CampoFormulario({
                        id: 'pf-nombre', etiqueta: 'Nombre', error: errores.nombre,
                        control: `<input id="pf-nombre" name="nombre" type="text" maxlength="100"
                            value="${esc(v.nombre)}" class="${CLASE_DE_ENTRADA}" ${
                                atributosDeError(errores, 'nombre')} />`
                    })}

                    ${UI.CampoFormulario({
                        id: 'pf-descripcion', etiqueta: 'Descripción', error: errores.descripcion,
                        control: `<textarea id="pf-descripcion" name="descripcion" rows="2" maxlength="255"
                            class="w-full bg-white border-[2px] border-black rounded-[18px] px-4 py-2 font-poppins
                            text-[14px] text-black focus:outline-none shadow-sm"
                            ${atributosDeError(errores, 'descripcion')}>${esc(v.descripcion)}</textarea>`
                    })}

                    ${UI.CampoFormulario({
                        id: 'pf-idCategoria', etiqueta: 'Categoría', error: errores.idCategoria,
                        control: `<select id="pf-idCategoria" name="idCategoria" class="${CLASE_DE_ENTRADA}"
                            ${atributosDeError(errores, 'idCategoria')}>
                            <option value="">Elige una categoría</option>
                            ${opcionesDeLista(categorias.map(c => [c.id, c.nombre]), v.idCategoria)}
                        </select>`
                    })}

                    ${UI.CampoFormulario({
                        id: 'pf-subcategoria', etiqueta: 'Subcategoría', error: errores.subcategoria,
                        control: `<input id="pf-subcategoria" name="subcategoria" type="text" maxlength="50"
                            value="${esc(v.subcategoria)}" class="${CLASE_DE_ENTRADA}" ${
                                atributosDeError(errores, 'subcategoria')} />`
                    })}`;
}

/**
 * Tipo, precio y stock.
 * @param {object} v Valores escritos
 * @param {object} errores Un mensaje por campo
 * @param {number|null} id Producto que se edita
 * @returns {string} HTML
 */
function camposDeVenta(v, errores, id) {
    return `${UI.CampoFormulario({
                        id: 'pf-tipo', etiqueta: 'Tipo', error: errores.tipo,
                        control: `<select id="pf-tipo" name="tipo" class="${CLASE_DE_ENTRADA}" ${
                                atributosDeError(errores, 'tipo')}>
                            ${opcionesDeLista(['Arepa', 'Bebida', 'Simple'].map(t => [t, t]), v.tipo)}
                        </select>`
                    })}

                    ${UI.CampoFormulario({
                        id: 'pf-precio', etiqueta: 'Precio en pesos', error: errores.precio,
                        control: `<input id="pf-precio" name="precio" type="text" inputmode="numeric"
                            placeholder="5000" value="${esc(v.precio)}" class="${CLASE_DE_ENTRADA}" ${
                                atributosDeError(errores, 'precio')} />`
                    })}

                    ${UI.CampoFormulario({
                        id: 'pf-stock', etiqueta: id ? 'Stock' : 'Stock inicial', error: errores.stock,
                        control: `<input id="pf-stock" name="stock" type="text" inputmode="numeric"
                            value="${esc(v.stock)}" class="${CLASE_DE_ENTRADA}" ${
                                atributosDeError(errores, 'stock')} />`
                    })}`;
}

/**
 * Selector de la imagen con su vista previa.
 * @param {object} v Valores escritos
 * @param {object} errores Un mensaje por campo
 * @param {string[]} imagenes Rutas
 * @returns {string} HTML
 */
function campoDeImagen(v, errores, imagenes) {
    return `${UI.CampoFormulario({
                        id: 'pf-imagen', etiqueta: 'Imagen', error: errores.imagen,
                        control: `
                            <div class="flex items-center gap-3">
                                <img id="pf-vista" src="${esc(v.imagen) || IMAGEN_VACIA}"
                                    alt="Vista previa de la imagen"
                                    class="w-[56px] h-[56px] object-cover rounded-[14px] border-[2px] border-black
                                        bg-white flex-shrink-0" />
                                <select id="pf-imagen" name="imagen" class="${CLASE_DE_ENTRADA}" ${
                                atributosDeError(errores, 'imagen')}>
                                    <option value="">Elige una imagen</option>
                                    ${opcionesDeLista(imagenes.map(r => [r, nombreDeImagen(r)]), v.imagen)}
                                </select>
                            </div>`
                    })}`;
}

/**
 * Botones de guardar y cancelar.
 * @param {number|null} id Producto que se edita
 * @param {boolean} enviando Si ya se envió
 * @returns {string} HTML
 */
function botonesDelFormulario(id, enviando) {
    return `<div class="flex gap-3 mt-2">
                        <button type="submit" ${enviando ? 'disabled' : ''}
                            class="flex-1 h-[48px] bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins
                                font-extrabold text-[16px] rounded-full border-[2.5px] border-black cursor-pointer
                                active:scale-95 transition-transform disabled:opacity-60">
                            ${enviando ? 'Guardando' : (id ? 'Guardar cambios' : 'Crear producto')}
                        </button>
                        <button type="button" data-modal-close="true"
                            class="h-[48px] px-5 bg-white text-black font-poppins font-bold text-[15px] rounded-full
                                border-[2.5px] border-black cursor-pointer active:scale-95 transition-transform">
                            Cancelar
                        </button>
                    </div>`;
}

// Ventana para crear o editar un producto
const MODALES_DE_FORMULARIO = {
    /**
     * Modal 5: formulario para crear o editar un producto, con la validación final en el servidor.
     * @returns {string} HTML
     */
    product_form() {
        const { id, valores: v, errores, enviando } = Store.productoForm;
        const { categorias, imagenes } = Store.inventario;

        return `
            <div id="modal-product-form-overlay" class="fixed inset-0 bg-black/60 z-50 flex items-center
                justify-center p-4">
                <button type="button" class="absolute inset-0 w-full h-full cursor-default" tabindex="-1"
                    aria-label="Cerrar" data-modal-close="true"></button>

                <form id="form-producto" novalidate role="dialog" aria-modal="true" aria-labelledby="pf-titulo"
                    class="relative w-full max-w-[380px] bg-[#EFE9E7] rounded-[36px] border-[2.5px] border-black p-6
                        shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col z-10 max-h-[92vh] overflow-y-auto
                        no-scrollbar animate-fade-in">
                    <h2 id="pf-titulo" class="font-poppins font-extrabold text-[#EE5622] text-[28px] tracking-tight
                        leading-none mb-4">${id ? 'Editar producto' : 'Nuevo producto'}</h2>

                    ${errores.general ? `
                        <p role="alert" class="font-poppins text-[13px] font-semibold text-[#B91C1C] mb-3">
                            ${esc(errores.general)}
                        </p>
                    ` : ''}

                    ${camposDeDescripcion(v, errores, categorias)}

                    ${camposDeVenta(v, errores, id)}

                    ${campoDeImagen(v, errores, imagenes)}

                    ${botonesDelFormulario(id, enviando)}
                </form>
            </div>
        `;
    }
};


// ===== components/modals.js =====






// Una función por modal; la clave es el nombre que se guarda en Store.activeModal
const MODALES = {
    ...MODALES_DE_MESA,
    ...MODALES_DE_PRODUCTO,
    ...MODALES_DE_PEDIDO,
    ...MODALES_DE_FORMULARIO
};

// Renderizador de ventanas modales y diálogos flotantes
function renderModals() {
    return Object.hasOwn(MODALES, Store.activeModal) ? MODALES[Store.activeModal]() : '';
}


// ===== screens/home.js =====




// Pantalla principal del menú
function renderHome() {
    const categories = Store.categories || CATEGORIES;

    return `
        <div class="w-full min-h-screen bg-[#F2EDEC] flex flex-col select-none pb-32">

            <header class="w-full max-w-2xl mx-auto px-4 pt-5 pb-3 flex items-center gap-3">
                <button type="button" id="btn-abrir-busqueda" aria-label="Buscar productos"
                    class="flex-1 h-[54px] bg-[#EFECE8] rounded-full border border-[#E2DDD7] px-4 flex items-center
                        shadow-sm cursor-pointer">
                    <span class="mr-3 flex-shrink-0">${Icons.searchOrange('w-7 h-7')}</span>
                    <span class="font-bagel text-[20px] text-[#D6CCC2] tracking-wide pt-0.5">Buscar</span>
                </button>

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
                    const items = Store.products.filter(p => (p.category || '').toLowerCase() === cat.toLowerCase());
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


// ===== screens/search.js =====




// Pantalla de búsqueda: el campo arriba y debajo los productos que coinciden

/**
 * Deja el texto en minúsculas y sin tildes, para que "cafe" encuentre "Café".
 * @param {string} texto Texto
 * @returns {string} Texto comparable
 */
function sinTildes(texto) {
    return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
}

function renderSearch() {
    const buscado = sinTildes(Store.searchQuery);
    const encontrados = buscado ? Store.products.filter(p => sinTildes(p.title).includes(buscado)) : [];
    const aviso = (texto) => `<p role="status" class="font-poppins text-[15px] text-black/60 text-center
        py-10">${texto}</p>`;
    let resultados = aviso('Escribe el nombre de un producto');
    if (encontrados.length) {
        resultados = `<div class="grid grid-cols-2 gap-3.5 sm:gap-5">
            ${encontrados.map(p => UI.ProductCard({ product: p })).join('')}
        </div>`;
    } else if (buscado) {
        resultados = aviso(`No encontramos "${esc(Store.searchQuery)}"`);
    }

    return `
        <div class="w-full min-h-screen bg-[#F2EDEC] flex flex-col select-none pb-16">
            <header class="w-full max-w-2xl mx-auto px-4 pt-5 pb-4">
                <div class="h-[54px] bg-[#EFECE8] rounded-full border border-[#C9C3BD] px-3 flex items-center
                    gap-3 shadow-md">
                    <button type="button" data-action="back-to-home" aria-label="Volver al menú"
                        class="shrink-0 cursor-pointer active:scale-90">${Icons.arrowBackGreyCircle('w-8 h-8')}</button>
                    <input id="input-busqueda" type="text" inputmode="search" value="${esc(Store.searchQuery)}"
                        placeholder="Buscar"
                        aria-label="Buscar productos" autocomplete="off"
                        class="w-full bg-transparent font-bagel text-[20px] text-black placeholder-[#D6CCC2]
                            focus:outline-none tracking-wide pt-0.5" />
                </div>
            </header>
            <main class="w-full max-w-2xl mx-auto px-4">${resultados}</main>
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



// Pantalla de inventario de administrador: los productos vienen del servidor, con los inhabilitados incluidos

// Estado local para alternar el modo de eliminación
let isDeleteMode = false;

function setInventoryDeleteMode(val) {
    isDeleteMode = val;
}

function getInventoryDeleteMode() {
    return isDeleteMode;
}

// Mensaje cuando los productos todavía no llegaron o el servidor no respondió
function estadoDeCarga() {
    const { error } = Store.inventario;
    return `
        <div class="bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-6 text-center">
            <p role="${error ? 'alert' : 'status'}" class="font-poppins font-bold text-[16px] text-black">
                ${error ? esc(error) : 'Cargando los productos'}
            </p>
            ${error ? `
                <button type="button" id="btn-inventory-retry"
                    class="mt-3 h-[40px] px-5 bg-[#EE5622] text-white font-poppins font-bold rounded-full border-[2px]
                        border-black cursor-pointer active:scale-95">Reintentar</button>
            ` : ''}
        </div>
    `;
}

function renderAdminInventory() {
    const { productos, categorias, cargado } = Store.inventario;

    const sections = categorias.map(cat => ({
        category: cat.nombre,
        items: productos.filter(p => p.category === cat.nombre)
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
                Un producto con ventas no se borra, se inhabilita.
            </p>

            ${cargado ? `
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
            ` : estadoDeCarga()}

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



/**
 * Botones para cambiar entre las tres listas, con cuántos elementos esperan en cada una.
 * @param {string} activa Lista que se está viendo
 * @param {{id: string, texto: string}[]} pestanas Las tres listas
 * @returns {string} HTML
 */
function barraDePestanas(activa, pestanas) {
    return pestanas.map(p => UI.Button({
        label: p.texto,
        variant: p.id === activa ? 'orange' : 'white',
        size: 'sm',
        attrs: `data-ventas-pestana="${p.id}" aria-pressed="${p.id === activa}"`,
        extraClasses: 'px-4'
    })).join('');
}

// Pantalla de Ventas: pedidos por aceptar, mesas por abrir y pedidos listos para entregar
function renderSales() {
    const { pedidos, cargado } = Store.personal;
    // Primero las mesas que piden apertura, luego las ocupadas
    const orden = { Solicitada: 0, Ocupada: 1, Bloqueada: 2, Libre: 3 };
    const mesas = [...Store.personal.mesas].sort((x, y) => orden[x.estado] - orden[y.estado] || x.numero - y.numero);
    const pendientes = pedidos.filter(p => p.estado === 'Pendiente');
    const listos = pedidos.filter(p => p.estado === 'Listo');
    const vacio = (texto) => `<p class="font-poppins text-white text-[15px]">${texto}</p>`;
    const porAprobar = mesas.filter(m => m.estado === 'Solicitada').length;
    const cargando = cargado ? '' : 'Cargando pedidos...';

    const listas = {
        pendientes: {
            titulo: 'Pedidos',
            nota: 'Recuerda verificar bien los pedidos',
            texto: `Pedidos por aceptar (${pendientes.length})`,
            tarjetas: pendientes.map(order => UI.PendingOrderCard({ order })).join('')
                || vacio(cargando || 'No hay pedidos pendientes')
        },
        mesas: {
            titulo: 'Mesas',
            nota: 'Aprueba la mesa solo si ves a alguien sentado',
            texto: `Mesas (${porAprobar} por aprobar)`,
            tarjetas: mesas.map(mesa => UI.MesaCard({ mesa })).join('')
        },
        listos: {
            titulo: 'Listos para entregar',
            texto: `Listos para entregar (${listos.length})`,
            tarjetas: listos.map(order => UI.SalesOrderCard({ order })).join('') || vacio('Nada listo por ahora')
        }
    };
    const activa = listas[Store.pestanaVentas];

    const content = `
        <div class="px-4 sm:px-6 mb-4 flex flex-wrap items-center gap-3">
            ${UI.SectionTitle({ text: activa.titulo, subtitle: activa.nota })}
            ${barraDePestanas(Store.pestanaVentas, Object.entries(listas).map(([id, l]) => ({ id, texto: l.texto })))}
        </div>
        <div class="w-full flex flex-wrap items-start gap-4 lg:gap-6 px-4 sm:px-6 py-2">
            ${activa.tarjetas}
        </div>
    `;

    return UI.AdminLayout({
        title: 'Ventas',
        ...salidaDelPersonal(),
        content,
        contentClass: 'items-stretch justify-start pt-7 pb-16'
    });
}


// ===== screens/kitchen.js =====



// Pantalla de Cocina: pedidos aceptados por Ventas, del más antiguo al más nuevo

/**
 * Una línea del pedido actual con su cantidad, sus opciones y la nota del cliente.
 * @param {object} linea Línea del pedido
 * @returns {string} HTML
 */
function lineaDelActual(linea) {
    const unidades = `${linea.cantidad} ${linea.cantidad === 1 ? 'unidad' : 'unidades'}`;
    const opciones = linea.opciones ? `, ${esc(linea.opciones)}` : '';
    const nota = linea.nota ? `<span class="block text-[#FFB59A]">Nota: ${esc(linea.nota)}</span>` : '';
    return `<li><b>${esc(linea.nombre_producto)}</b>: ${unidades}${opciones}${nota}</li>`;
}

/**
 * Detalle del pedido elegido y el botón grande para marcarlo.
 * @param {object} pedido Pedido actual
 * @returns {string} HTML
 */
function pedidoActual(pedido) {
    const destino = pedido.tipo_pedido === 'Mesa' ? `Mesa ${pedido.mesa}` : pedido.tipo_pedido;
    return `
        <section aria-live="polite" class="mx-4 sm:mx-6 mt-4 max-w-[800px] bg-black rounded-[40px] px-6 py-4
            text-white shadow-lg">
            <h2 class="font-bagel text-[22px] lg:text-[30px] leading-tight">Actual:
                <span class="text-[#EE5622] uppercase">${esc(pedido.lineas[0].nombre_producto)}</span></h2>
            <p class="font-poppins font-bold text-[14px] lg:text-[16px]">
                Pedido ${pedido.id_pedido}, ${esc(destino)}</p>
            <ul class="font-poppins text-[14px] lg:text-[16px]">${pedido.lineas.map(lineaDelActual).join('')}</ul>
        </section>
        <button type="button" data-pedido-accion="listo" data-pedido-id="${pedido.id_pedido}"
            class="self-center mt-5 bg-[#EE5622] text-white font-poppins font-bold text-[22px] lg:text-[30px]
                rounded-[24px] border-[6px] border-black px-8 lg:px-16 py-4 shadow-lg cursor-pointer
                active:scale-95 transition-transform">Marcar Realizado</button>
    `;
}

function renderKitchen() {
    const { pedidos, cargado } = Store.personal;
    // Si el elegido ya salió de la cola, el actual vuelve a ser el más antiguo
    const actual = pedidos.find(p => p.id_pedido === Store.pedidoDeCocina) || pedidos[0];

    const cola = `
        <div class="w-full flex items-start gap-4 lg:gap-6 overflow-x-auto px-4 sm:px-6 py-3 snap-x scroll-px-4 sm:scroll-px-6 no-scrollbar">
            ${pedidos.map(order => UI.KitchenCard({ order, elegido: order === actual })).join('')}
        </div>
        ${actual ? pedidoActual(actual) : ''}
    `;
    const vacio = `
        <p class="w-full text-center py-12 font-bagel text-white text-[20px] drop-shadow-md">
            ${cargado ? 'No hay pedidos en preparación' : 'Cargando pedidos...'}</p>
    `;

    return UI.AdminLayout({
        title: 'Cocina',
        ...salidaDelPersonal(),
        content: `
            <div class="px-4 sm:px-6 mb-2">${UI.SectionTitle({ text: 'Pedidos' })}</div>
            ${actual ? cola : vacio}
        `,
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

// Dibujos de las tres tarjetas, con su color
const TARJETAS = [
    {
        titulo: 'Ingresos',
        color: 'bg-[#16A34A]',
        dibujo: '<rect x="5" y="12" width="38" height="24" rx="5"/><circle cx="24" cy="24" r="6"/>' +
            '<path d="M12 19v.1M36 29v.1"/>',
        valor: reporte => precioCOP(reporte.ingresos)
    },
    {
        titulo: 'Pedidos',
        color: 'bg-[#EE5622]',
        dibujo: '<path d="M12 6h24v36l-6-4-6 4-6-4-6 4z"/><path d="M18 16h12M18 24h12M18 32h6"/>',
        valor: reporte => reporte.pedidos
    },
    {
        titulo: 'Productos vendidos',
        color: 'bg-[#661C1C]',
        dibujo: '<path d="M6 22a18 12 0 0 1 36 0z"/>' +
            '<path d="M7 29h34M8 35a5 5 0 0 0 5 4h22a5 5 0 0 0 5-4M11 29l5 3 6-3 6 3 6-3"/>',
        valor: reporte => reporte.unidades
    }
];

const CAJA = 'bg-[#F2EDEC] border-[2.5px] border-black shadow-[0_6px_14px_rgba(0,0,0,0.25)]';

/**
 * Ingresos, pedidos y productos vendidos de un periodo.
 * @param {object|null} reporte Respuesta del servidor, o null mientras llega
 * @returns {string} HTML
 */
function tarjetasDeVentas(reporte) {
    return `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4">
            ${TARJETAS.map(t => `
                <div class="${CAJA} rounded-[24px] p-3 lg:p-4 flex items-center gap-3">
                    <span class="${t.color} w-14 h-14 shrink-0 rounded-[16px] border-[2.5px] border-black flex
                        items-center justify-center">
                        <svg viewBox="0 0 48 48" class="w-9 h-9" fill="none" stroke="#fff" stroke-width="3.5"
                            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t.dibujo}</svg>
                    </span>
                    <div class="min-w-0">
                        <span class="block font-poppins text-[12px] lg:text-[13px] text-black/60">${t.titulo}</span>
                        <span class="block font-bagel text-black text-[20px] lg:text-[26px] leading-tight">
                            ${reporte ? t.valor(reporte) : '...'}</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

/**
 * Frase con el producto más vendido de hoy.
 * @param {object|null} hoy Reporte de hoy
 * @returns {string} HTML
 */
function notaDeHoy(hoy) {
    if (!hoy) return '';
    const primero = hoy.masVendidos[0];
    const texto = primero
        ? `Lo más vendido hoy: <b>${esc(primero.nombre)}</b>, ${contarUnidades(primero.unidades)}`
        : 'Hoy todavía no hay ventas';
    return `<p class="bg-[#F2EDEC] border-[2.5px] border-black rounded-full px-4 py-2 font-poppins text-[13px]
        text-black">${texto}</p>`;
}

/**
 * @param {number} n Cantidad
 * @returns {string} "1 unidad" o "5 unidades"
 */
function contarUnidades(n) {
    return `${n} ${n === 1 ? 'unidad' : 'unidades'}`;
}

/**
 * Campos Desde y Hasta con su botón, solo para el rango de fechas.
 * @param {{filtro: string, desde: string, hasta: string}} reportes Estado de los reportes
 * @returns {string} HTML
 */
function camposDeRango({ filtro, desde, hasta }) {
    if (filtro !== RANGO) return '';
    const campo = (id, etiqueta, valor) => `
        <label class="flex items-center gap-2 h-[44px] bg-white rounded-full border-[2px] border-black px-3
            font-poppins font-bold text-[13px] text-black">${etiqueta}
            <input type="date" id="${id}" value="${esc(valor)}" class="bg-transparent focus:outline-[#EE5622]" />
        </label>
    `;
    return `
        ${campo('reporte-desde', 'Desde', desde)}
        ${campo('reporte-hasta', 'Hasta', hasta)}
        ${UI.Button({ label: 'Consultar', size: 'sm', attrs: 'id="btn-consultar-reporte"', extraClasses: 'px-5' })}
    `;
}

/**
 * Lista de los productos más vendidos, con foto y una barra proporcional al primero.
 * @param {object|null} reporte Reporte del periodo elegido
 * @returns {string} HTML
 */
function productosMasVendidos(reporte) {
    const lista = reporte?.masVendidos || [];
    const filas = lista.map(p => `
        <li class="flex items-center gap-3 py-2 border-t border-black/10 first:border-t-0">
            <img src="${esc(p.imagen)}" alt="" class="w-[52px] h-[48px] shrink-0 object-cover rounded-[14px]
                border-2 border-black" />
            <span class="w-[110px] sm:w-[210px] shrink-0 font-poppins font-bold text-[13px] sm:text-[16px]
                leading-tight">${esc(p.nombre)}</span>
            <span class="flex-1 h-[20px] bg-white border-2 border-black rounded-full overflow-hidden"
                aria-hidden="true">
                <span class="block h-full bg-[#EE5622] rounded-full"
                    style="width:${Math.round((p.unidades / lista[0].unidades) * 100)}%"></span>
            </span>
            <span class="shrink-0 w-[76px] sm:w-[110px] text-right font-poppins font-bold text-[12px] sm:text-[14px]">
                ${contarUnidades(p.unidades)}</span>
        </li>
    `).join('');
    const vacio = reporte ? 'Sin ventas en estas fechas' : 'Consultando...';
    return `
        <section class="${CAJA} rounded-[28px] px-4 sm:px-6 py-4 text-black">
            <h2 class="font-bagel text-[22px] mb-1">Productos más vendidos</h2>
            ${filas ? `<ol>${filas}</ol>` : `<p class="font-poppins text-[14px]">${vacio}</p>`}
        </section>
    `;
}

function renderAdminReports() {
    const reportes = Store.reportes;
    const aviso = reportes.error
        ? `<p role="alert" class="bg-white rounded-[16px] border-[2.5px] border-black px-4 py-3 font-poppins
            font-semibold text-[13px] text-[#B23A12]">${esc(reportes.error)}</p>`
        : '';

    const content = `
        <div class="w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col gap-4">
            ${aviso}
            <div class="flex flex-wrap items-center gap-3">
                ${UI.SectionTitle({ text: 'Ventas del día' })}
                ${notaDeHoy(reportes.hoy)}
            </div>
            ${tarjetasDeVentas(reportes.hoy)}

            <div class="flex flex-wrap items-center gap-3">
                ${UI.SectionTitle({ text: 'Filtrar' })}
                ${UI.Dropdown({
                    id: 'btn-toggle-reports-dropdown',
                    options: ['Mes', 'Semana', 'Día', 'Año', RANGO],
                    selected: reportes.filtro,
                    open: isReportsDropdownOpen,
                    optionAttr: 'data-select-report-filter'
                })}
                ${camposDeRango(reportes)}
            </div>
            ${tarjetasDeVentas(reportes.periodo)}
            ${productosMasVendidos(reportes.periodo)}
        </div>
    `;

    return UI.AdminLayout({
        title: 'Reporte',
        backAction: 'back-to-dashboard',
        backLabel: 'Volver al panel',
        content,
        contentClass: 'items-stretch justify-start pt-5 pb-16'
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


// ===== manejadores/comunes.js =====



// Ayudas que comparten varios manejadores

/**
 * Escribe un mensaje de error en su párrafo y lo hace visible.
 * @param {HTMLElement} elemento Párrafo del error
 * @param {string} texto Mensaje para la persona
 */
function mostrarErrorEn(elemento, texto) {
    elemento.textContent = texto;
    elemento.classList.remove('hidden');
}

/**
 * Vuelve a habilitar el botón que se envió y explica por qué no se pudo.
 * @param {HTMLButtonElement} boton Botón que se había deshabilitado
 * @param {HTMLElement} errorMsg Párrafo del error
 * @param {string} texto Mensaje para la persona
 */
function liberarBotonConError(boton, errorMsg, texto) {
    boton.disabled = false;
    mostrarErrorEn(errorMsg, texto);
}

/**
 * Lee un campo sin espacios sobrantes; si no está en pantalla devuelve texto vacío.
 * @param {string} id Identificador del campo
 * @returns {string} Valor escrito
 */
function leerCampo(id) {
    return (document.getElementById(id)?.value || '').trim();
}

/**
 * Muestra un aviso grande en el centro; se cierra solo o al tocarlo.
 * @param {'ok'|'no'|'espera'|'cocina'} tipo Qué se está avisando
 * @param {string} titulo Frase principal
 * @param {string[]} lineas Detalles debajo del título
 */
function mostrarAvisoGrande(tipo, titulo, lineas) {
    document.getElementById('aviso-grande')?.remove();
    const aviso = document.createElement('button');
    aviso.type = 'button';
    aviso.id = 'aviso-grande';
    aviso.className = 'fixed inset-0 z-[60] w-full bg-black/50 flex items-center justify-center p-4 cursor-pointer';
    aviso.innerHTML = `
        <span role="status" class="w-full max-w-[440px] bg-[#F2EDEC] rounded-[40px] border-[3px] border-black px-7
            py-8 shadow-2xl flex flex-col items-center gap-3 text-center text-black">
            ${iconoDeAviso(tipo)}
            <span class="font-bagel text-[28px] leading-tight">${esc(titulo)}</span>
            ${lineas.map(l => `<span class="font-poppins text-[16px]">${esc(l)}</span>`).join('')}
        </span>`;
    aviso.addEventListener('click', e => {
        e.stopPropagation();
        aviso.remove();
    });
    document.body.appendChild(aviso);
    setTimeout(() => aviso.remove(), 3500);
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


// ===== manejadores/productos.js =====




// El menú del cliente se lee del servidor; sin servidor se queda el catálogo inicial de store.js
async function cargarMenu() {
    try {
        const [lista, categorias] = await Promise.all([listarProductos(), listarCategorias()]);
        Store.products = lista.productos.map(desdeApi);
        Store.categories = categorias.categorias.map(c => c.nombre);
        Store.notify();
    } catch {
        // Servidor apagado: la interfaz sigue mostrando el catálogo inicial
    }
}

// El inventario trae también los productos inhabilitados, las categorías y las imágenes disponibles
async function cargarInventario() {
    Store.inventario.intentado = true;
    Store.inventario.error = null;
    try {
        const [lista, categorias, imagenes] = await Promise.all([
            listarProductosGestion(), listarCategorias(), listarImagenesProducto()
        ]);
        Store.inventario = {
            productos: lista.productos.map(desdeApi),
            categorias: categorias.categorias,
            imagenes: imagenes.imagenes,
            intentado: true,
            cargado: true,
            error: null
        };
    } catch (error) {
        Store.inventario.cargado = false;
        Store.inventario.error = error.message;
    }
    Store.notify();
}

// Cambia en la lista del inventario el producto que el servidor acaba de devolver
function reemplazarEnInventario(producto) {
    const nuevo = desdeApi(producto);
    Store.inventario.productos = Store.inventario.productos.map(p => (p.id === nuevo.id ? nuevo : p));
    Store.notify();
}

async function ajustarExistencias(id, delta) {
    try {
        reemplazarEnInventario((await cambiarStockProducto(Number(id), delta)).producto);
        cargarMenu();
    } catch (error) {
        showGlobalToast(error.message);
    }
}

async function cambiarEstadoDeProducto(id, activar) {
    try {
        reemplazarEnInventario((await cambiarEstadoProducto(Number(id), activar)).producto);
        showGlobalToast(activar ? 'Producto habilitado' : 'Producto inhabilitado');
        cargarMenu();
    } catch (error) {
        showGlobalToast(error.message);
    }
}

async function borrarProducto(id) {
    const producto = Store.inventario.productos.find(p => p.id === id);
    if (!producto || !confirm(`¿Eliminar "${producto.name}"? Esta acción no se puede deshacer.`)) return;
    try {
        await eliminarProducto(Number(id));
        showGlobalToast('Producto eliminado');
        await cargarInventario();
        cargarMenu();
    } catch (error) {
        showGlobalToast(error.message);
    }
}

// Envía el formulario de producto: crea o actualiza, y muestra el error de cada campo si el servidor lo rechaza
async function guardarProducto(formulario) {
    const f = Store.productoForm;
    f.valores = Object.fromEntries(new FormData(formulario));
    f.errores = {};
    f.enviando = true;
    Store.notify();
    try {
        if (f.id) {
            await actualizarProducto(f.id, f.valores);
        } else {
            await crearProducto(f.valores);
        }
        Store.setModal(null);
        showGlobalToast(f.id ? 'Producto actualizado' : 'Producto creado');
        await cargarInventario();
        cargarMenu();
    } catch (error) {
        f.enviando = false;
        f.errores = error.errores || { general: error.message };
        Store.notify();
        document.querySelector('#form-producto [aria-invalid="true"]')?.focus();
    }
}

/** Vuelve a pedir los productos después de un error de carga. */
function reintentarInventario() {
    Store.inventario.intentado = false;
    Store.notify();
}

/**
 * Abre el formulario con los datos del producto.
 * @param {HTMLElement} boton Elemento con data-edit-product-id
 */
function editarProducto(boton) {
    const producto = Store.inventario.productos.find(p => p.id === boton.dataset.editProductId);
    if (producto) Store.abrirFormularioProducto(producto);
}

/**
 * Elimina el producto sin que el clic llegue a nada más.
 * @param {HTMLElement} boton Elemento con data-delete-product-id
 * @param {Event} e Evento de clic
 */
function eliminarDesdeBoton(boton, e) {
    e.stopPropagation();
    borrarProducto(boton.dataset.deleteProductId);
}

/**
 * La vista previa de la imagen sigue a la que se elige en el formulario de producto.
 * @param {Event} e Evento de cambio
 */
function actualizarVistaDeImagen(e) {
    if (e.target.id !== 'pf-imagen') return;
    const vista = document.getElementById('pf-vista');
    if (vista && e.target.value) vista.src = e.target.value;
}


// ===== manejadores/personal.js =====




// Personal: ingreso, Ventas y Cocina

/**
 * El formulario del personal no admite cuentas de cliente.
 * @param {HTMLButtonElement} boton Botón que se había deshabilitado
 * @param {HTMLElement} errorMsg Párrafo del error
 */
function rechazarCuentaDeCliente(boton, errorMsg) {
    liberarBotonConError(boton, errorMsg, 'Esta es una cuenta de cliente. Para pedir usa el carrito.');
}

/**
 * Muestra la respuesta de una acción de Ventas o Cocina y vuelve a pedir los datos.
 * @param {Promise<{mensaje: string}>} peticion Petición ya enviada
 */
function terminarAccionDelPersonal(peticion) {
    peticion
        .then(r => showGlobalToast(r.mensaje))
        .catch(error => showGlobalToast(error.message))
        .finally(cargarDatosPersonal);
}

/**
 * Ventas: aprueba, rechaza, libera, bloquea o desbloquea una mesa.
 * @param {HTMLButtonElement} boton Elemento con data-mesa-accion
 */
function atenderMesa(boton) {
    const numero = Number(boton.getAttribute('data-mesa-numero'));
    const accion = boton.getAttribute('data-mesa-accion');
    const peticion = accion === 'desbloquear'
        ? accionMesa(numero, 'bloquear', { bloquear: false })
        : accionMesa(numero, accion);
    boton.disabled = true;
    terminarAccionDelPersonal(peticion);
}

/**
 * Cómo se nombra el destino de un pedido en un aviso.
 * @param {object} pedido Pedido
 * @returns {string} "Mesa 3", "domicilio" o "para recoger"
 */
function destinoDelPedido(pedido) {
    if (pedido.tipo_pedido === 'Mesa') return `Mesa ${pedido.mesa}`;
    return pedido.tipo_pedido === 'Domicilio' ? 'domicilio' : 'para recoger';
}

// Aviso grande de cada acción sobre un pedido: tipo, título y detalles
const AVISOS_DE_PEDIDO = {
    aceptar: p => [
        'cocina',
        'Producto agregado a la cola de cocina',
        [`Pedido ${p.id_pedido}, ${destinoDelPedido(p)}, ${p.nombre_cliente}`]
    ],
    rechazar: p => [
        'no',
        'Pedido rechazado',
        [`Pedido ${p.id_pedido}, ${destinoDelPedido(p)}, ${p.nombre_cliente}`]
    ],
    listo: p => [
        'ok',
        'Producto realizado',
        [
            `Pedido ${p.id_pedido}, ${destinoDelPedido(p)}, ${p.lineas[0].nombre_producto}`,
            'Continúe con el siguiente producto en la cola'
        ]
    ]
};

const METODOS_DE_PAGO = ['Efectivo', 'Tarjeta', 'Transferencia', 'Nequi'];

/**
 * Crea la ventana oscura que cubre la pantalla, con su tarjeta al centro.
 * @param {string} id Identificador de la ventana
 * @param {string} contenido HTML de la tarjeta
 * @returns {HTMLDivElement} La ventana ya agregada a la página
 */
function abrirVentana(id, contenido) {
    document.getElementById(id)?.remove();
    const ventana = document.createElement('div');
    ventana.id = id;
    ventana.setAttribute('role', 'dialog');
    ventana.setAttribute('aria-modal', 'true');
    ventana.className = 'fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4';
    ventana.innerHTML = `
        <section class="w-full max-w-[440px] bg-[#F2EDEC] rounded-[40px] border-[3px] border-black px-7 py-7
            shadow-2xl flex flex-col gap-3 text-black font-poppins">${contenido}</section>`;
    document.body.appendChild(ventana);
    return ventana;
}

/**
 * Pasa el valor recibido escrito por Ventas a centavos.
 * @param {string} texto Valor escrito, por ejemplo 10000 o 10000.50
 * @returns {number|null} Centavos, o null si no es un valor válido
 */
function leerCentavos(texto) {
    const partes = /^([0-9]{1,8})(?:\.([0-9]{1,2}))?$/.exec(String(texto).trim());
    return partes ? Number(partes[1]) * 100 + Number((partes[2] ?? '0').padEnd(2, '0')) : null;
}

/**
 * V06: Ventas elige el método de pago y, en efectivo, escribe lo que recibió. Después nace el comprobante.
 * @param {object} pedido Pedido pendiente de la lista de Ventas
 */
function abrirConfirmarPago(pedido) {
    const totalCentavos = Math.round(Number(pedido.total) * 100);
    const metodos = METODOS_DE_PAGO.map((m, i) => `
        <label class="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="metodo-pago" value="${m}" ${i === 0 ? 'checked' : ''}
                class="w-5 h-5 accent-[#EE5622]" />${m}</label>`).join('');
    const ventana = abrirVentana('confirmar-pago', `
        <h2 class="font-bagel text-[28px] leading-tight text-center">Confirmar pago</h2>
        <p class="text-center">Pedido ${pedido.id_pedido}, ${esc(destinoDelPedido(pedido))}, ${esc(pedido.nombre_cliente)}</p>
        <p class="text-center font-bold text-[20px]">Total: ${precioCOP(pedido.total)}</p>
        <fieldset class="grid grid-cols-2 gap-2"><legend class="font-bold mb-1">Método de pago</legend>${metodos}</fieldset>
        <label data-pago-efectivo class="flex flex-col gap-1 font-bold">Recibido
            <input type="text" inputmode="decimal" data-pago-recibido autocomplete="off"
                class="border-2 border-black rounded-full px-4 py-2 font-normal" /></label>
        <p data-pago-cambio class="font-bold" aria-live="polite"></p>
        <p data-pago-error class="text-[#B23A12] text-[14px]" role="alert"></p>
        <button type="button" data-pago-confirmar class="bg-[#EE5622] text-white font-bold rounded-full py-3
            border-2 border-black">Confirmar pago y generar comprobante</button>
        <button type="button" data-pago-cancelar class="underline">Cancelar</button>`);
    const recibido = ventana.querySelector('[data-pago-recibido]');
    const cambio = ventana.querySelector('[data-pago-cambio]');
    const error = ventana.querySelector('[data-pago-error]');
    const metodoElegido = () => ventana.querySelector('input[name="metodo-pago"]:checked').value;
    const actualizar = () => {
        const efectivo = metodoElegido() === 'Efectivo';
        ventana.querySelector('[data-pago-efectivo]').hidden = !efectivo;
        const centavos = leerCentavos(recibido.value);
        cambio.textContent = efectivo && centavos !== null && centavos >= totalCentavos
            ? `Cambio: ${precioCOP((centavos - totalCentavos) / 100)}` : '';
    };
    ventana.addEventListener('change', actualizar);
    recibido.addEventListener('input', actualizar);
    ventana.querySelector('[data-pago-cancelar]').addEventListener('click', () => ventana.remove());
    ventana.querySelector('[data-pago-confirmar]').addEventListener('click', e => {
        const metodoPago = metodoElegido();
        const pago = metodoPago === 'Efectivo' ? { metodoPago, valorRecibido: recibido.value.trim() } : { metodoPago };
        e.currentTarget.disabled = true;
        confirmarPago(pedido.id_pedido, pago)
            .then(r => {
                ventana.remove();
                mostrarComprobante(r.comprobante);
            })
            .catch(err => {
                error.textContent = err.message;
                e.currentTarget.disabled = false;
            });
    });
    actualizar();
    recibido.focus();
}

/**
 * V07: comprobante de venta que nace al confirmar el pago. Enviar a cocina cierra la ventana.
 * @param {object} c Comprobante que devolvió el servidor
 */
function mostrarComprobante(c) {
    const fecha = new Date(c.fecha).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' });
    const destino = destinoDelPedido({ tipo_pedido: c.pedido.tipo, mesa: c.pedido.mesa });
    const lineas = c.pedido.lineas.map(l => `
        <li class="flex justify-between gap-3"><span>${l.cantidad} x ${esc(l.producto)}${l.opciones
            ? ` (${esc(l.opciones)})` : ''}</span><span>${precioCOP(l.subtotal)}</span></li>`).join('');
    const efectivo = c.valorRecibido === null ? '' : `
        <p class="flex justify-between"><span>Efectivo recibido</span><span>${precioCOP(c.valorRecibido)}</span></p>
        <p class="flex justify-between"><span>Cambio</span><span>${precioCOP(c.cambio)}</span></p>`;
    const ventana = abrirVentana('comprobante-venta', `
        <h2 class="font-bagel text-[28px] leading-tight text-center">Comiglori</h2>
        <p class="text-center font-bold">Comprobante de venta ${esc(c.numero)}</p>
        <p>Fecha: ${esc(fecha)}</p>
        <p>Cliente: ${esc(c.pedido.cliente)}</p>
        <p>Atendió: ${esc(c.atendio ?? 'Ventas')}</p>
        <p>Tipo: ${esc(destino)}, pago con ${esc(c.metodoPago)}</p>
        <ul class="flex flex-col gap-1 border-y-2 border-black py-2">${lineas}
            <li class="flex justify-between"><span>Envío</span><span>${precioCOP(c.pedido.costoEnvio)}</span></li></ul>
        <p class="flex justify-between font-bold text-[20px]"><span>TOTAL</span><span>${precioCOP(c.total)}</span></p>
        ${efectivo}
        <p class="text-[12px] text-center">Documento de control interno. No es factura electrónica.</p>
        <div class="flex gap-2">
            <button type="button" data-comprobante-imprimir class="flex-1 rounded-full py-3 border-2 border-black
                font-bold">Imprimir</button>
            <button type="button" data-comprobante-cocina class="flex-1 bg-[#EE5622] text-white rounded-full py-3
                border-2 border-black font-bold">Enviar a cocina</button>
        </div>`);
    ventana.querySelector('[data-comprobante-imprimir]').addEventListener('click', () => window.print());
    ventana.querySelector('[data-comprobante-cocina]').addEventListener('click', () => {
        ventana.remove();
        mostrarAvisoGrande('cocina', 'Producto agregado a la cola de cocina', [
            `Pedido ${c.pedido.numero}, ${destino}, ${c.pedido.cliente}`
        ]);
        cargarDatosPersonal();
    });
}

/**
 * Ventas y Cocina: avanza el estado de un pedido.
 * @param {HTMLButtonElement} boton Elemento con data-pedido-accion
 */
function avanzarPedido(boton) {
    boton.disabled = true;
    const id = Number(boton.getAttribute('data-pedido-id'));
    const accion = boton.getAttribute('data-pedido-accion');
    // El pedido se busca antes de la petición, porque después ya salió de la lista
    const pedido = Store.personal.pedidos.find(p => p.id_pedido === id);
    if (accion === 'aceptar' && pedido) {
        boton.disabled = false;
        abrirConfirmarPago(pedido);
        return;
    }
    const peticion = cambiarEstadoPedido(id, accion);
    if (!pedido || !Object.hasOwn(AVISOS_DE_PEDIDO, accion)) {
        terminarAccionDelPersonal(peticion);
        return;
    }
    peticion
        .then(() => mostrarAvisoGrande(...AVISOS_DE_PEDIDO[accion](pedido)))
        .catch(error => showGlobalToast(error.message))
        .finally(cargarDatosPersonal);
}

/**
 * Ventas: cambia entre pedidos por aceptar, mesas y listos.
 * @param {Element} boton Botón con data-ventas-pestana
 */
function elegirPestanaDeVentas(boton) {
    Store.pestanaVentas = boton.getAttribute('data-ventas-pestana');
    Store.notify();
}

/**
 * Cocina: deja como actual el pedido que se tocó en la cola.
 * @param {Element} tarjeta Tarjeta con data-pedido-elegir
 */
function elegirPedidoDeCocina(tarjeta) {
    Store.pedidoDeCocina = Number(tarjeta.getAttribute('data-pedido-elegir'));
    Store.notify();
}

/**
 * Inicio de sesión del personal contra el servidor.
 * @param {HTMLButtonElement} boton Botón Ingresar
 */
function ingresarPersonal(boton) {
    const email = document.getElementById('admin-auth-email').value.trim();
    const password = document.getElementById('admin-auth-password').value;
    const errorMsg = document.getElementById('admin-auth-error');
    boton.disabled = true;
    iniciarSesion(email, password)
        .then(({ usuario, token }) => {
            if (usuario.rol === 'Cliente') {
                rechazarCuentaDeCliente(boton, errorMsg);
                return;
            }
            Store.iniciarSesion(usuario, token);
            Store.setScreen(ROLES[usuario.rol].inicio);
        })
        .catch(error => liberarBotonConError(boton, errorMsg, error.message));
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


// ===== manejadores/rangoDeFechas.js =====
// Fechas de cada filtro de reportes, con el calendario del equipo

// Filtro en el que la persona escribe las dos fechas
const RANGO = 'Rango de fechas';

/**
 * Escribe una fecha local como AAAA-MM-DD.
 * @param {Date} fecha Fecha
 * @returns {string} Fecha escrita
 */
function escribirFecha(fecha) {
    const dos = n => String(n).padStart(2, '0');
    return `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}`;
}

/**
 * Rango que va desde el comienzo del día, la semana (lunes), el mes o el año hasta hoy.
 * @param {'Día'|'Semana'|'Mes'|'Año'} filtro Periodo elegido
 * @param {Date} [hoy] Día actual
 * @returns {{desde: string, hasta: string}} Primer y último día
 */
function rangoDelFiltro(filtro, hoy = new Date()) {
    const desde = new Date(hoy);
    if (filtro === 'Semana') desde.setDate(hoy.getDate() - ((hoy.getDay() + 6) % 7));
    if (filtro === 'Mes') desde.setDate(1);
    if (filtro === 'Año') desde.setMonth(0, 1);
    return { desde: escribirFecha(desde), hasta: escribirFecha(hoy) };
}


// ===== manejadores/inventarioReportes.js =====








// Inventario y reportes del Administrador

/** Enciende o apaga el modo eliminar del inventario. */
function alternarModoEliminar() {
    setInventoryDeleteMode(!getInventoryDeleteMode());
    renderApp();
}

/** Abre o cierra el filtro desplegable de reportes. */
function alternarFiltroDeReportes() {
    toggleReportsDropdown();
    renderApp();
}

// Número de la última consulta, para descartar las respuestas que llegan tarde
let consultaActual = 0;

/** Consulta las ventas de hoy y las del filtro elegido, y vuelve a pintar. */
async function cargarReportes() {
    const reportes = Store.reportes;
    const consulta = ++consultaActual;
    reportes.intentado = true;
    reportes.periodo = null;
    reportes.error = null;
    const elegido = reportes.filtro === RANGO ? reportes : rangoDelFiltro(reportes.filtro);
    try {
        const [hoy, periodo] = await Promise.all(
            [rangoDelFiltro('Día'), elegido].map(({ desde, hasta }) => consultarVentas(desde, hasta))
        );
        if (consulta !== consultaActual) return;
        reportes.hoy = hoy;
        reportes.periodo = periodo;
    } catch (error) {
        if (consulta !== consultaActual) return;
        reportes.error = error.message;
    }
    if (Store.currentScreen === 'admin_reports') renderApp();
}

/**
 * Aplica el filtro elegido en reportes. El rango de fechas empieza con lo que va del mes.
 * @param {Element} boton Opción del desplegable
 */
function elegirFiltroDeReportes(boton) {
    const reportes = Store.reportes;
    reportes.filtro = boton.getAttribute('data-select-report-filter');
    if (reportes.filtro === RANGO && !reportes.desde) Object.assign(reportes, rangoDelFiltro('Mes'));
    setReportsDropdownOpen(false);
    cargarReportes();
    renderApp();
}

/** Consulta las ventas entre las dos fechas escritas. */
function consultarRango() {
    Store.reportes.desde = leerCampo('reporte-desde');
    Store.reportes.hasta = leerCampo('reporte-hasta');
    cargarReportes();
    renderApp();
}


// ===== render.js =====


// Importación de pantallas














// Componentes globales








// Pantalla que arma cada valor de Store.currentScreen
const PANTALLAS = {
    home: renderHome,
    category: renderCategory,
    search: renderSearch,
    cart: renderCart,
    admin_auth: renderAdminAuth,
    admin_profiles: renderAdminProfiles,
    admin_dashboard: renderAdminDashboard,
    admin_inventory: armarInventario,
    sales: renderSales,
    kitchen: renderKitchen,
    admin_reports: armarReportes,
    admin_roles: renderAdminRoles,
    cliente_auth: renderClienteAuth
};

/**
 * Pide los productos la primera vez que se entra al inventario y arma la pantalla.
 * @returns {string} HTML del inventario
 */
function armarInventario() {
    if (!Store.inventario.intentado) cargarInventario();
    return renderAdminInventory();
}

/**
 * Pide las ventas la primera vez que se entra a reportes y arma la pantalla.
 * @returns {string} HTML de los reportes
 */
function armarReportes() {
    if (!Store.reportes.intentado) cargarReportes();
    return renderAdminReports();
}

/** Las pantallas del personal piden sesión y solo se abren si el rol las tiene permitidas. */
function aplicarPermisosDePantalla() {
    const esDelPersonal = Object.values(ROLES).some(r => r.pantallas.includes(Store.currentScreen));
    if (!esDelPersonal) return;
    const permitidas = Store.sesion ? ROLES[Store.sesion.rol].pantallas : [];
    if (!permitidas.includes(Store.currentScreen)) {
        Store.currentScreen = Store.sesion ? ROLES[Store.sesion.rol].inicio : 'admin_auth';
    }
}

// Orden en que se arma la pantalla
function renderApp() {
    const app = document.getElementById('app');
    if (!app) return;

    aplicarPermisosDePantalla();

    // El inventario y los reportes se vuelven a pedir al servidor cada vez que se entra a la pantalla
    if (Store.currentScreen !== 'admin_inventory') Store.inventario.intentado = false;
    if (Store.currentScreen !== 'admin_reports') Store.reportes.intentado = false;

    // Renderizar la pantalla según el estado actual; un nombre desconocido muestra el inicio
    const armar = Object.hasOwn(PANTALLAS, Store.currentScreen) ? PANTALLAS[Store.currentScreen] : renderHome;
    const screenHtml = armar();

    // Barra de navegación flotante
    const isShoppingScreen = ['home', 'category'].includes(Store.currentScreen);
    const navHtml = isShoppingScreen ? floatingNav('home', Store.cartItems.length) + UI.BotonEscanear() : '';

    // Modales y ventanas emergentes
    const modalsHtml = renderModals();

    // Ensamblaje final en el DOM; una ventana larga se queda donde la persona la estaba leyendo
    const desplazado = app.querySelector('[data-conserva-scroll]')?.scrollTop;
    app.innerHTML = `${screenHtml}${navHtml}${modalsHtml}`;
    const ventana = app.querySelector('[data-conserva-scroll]');
    if (ventana && desplazado) ventana.scrollTop = desplazado;
    vigilarPantallaPersonal();
}


// ===== manejadores/navegacion.js =====



// Navegación

/**
 * Cambia de pantalla y cierra la ventana desde la que se pidió, para que no quede encima.
 * @param {Element} boton Elemento con data-nav
 */
function irAPantalla(boton) {
    Store.activeModal = null;
    Store.setScreen(boton.getAttribute('data-nav'));
}

// Qué hace cada botón con data-action; un valor que no esté aquí no hace nada
const ACCIONES_DE_BOTON = {
    'back-to-home': () => Store.setScreen('home'),
    'back-to-cart': () => Store.setScreen('cart'),
    logout: () => {
        Store.cerrarSesion();
        Store.setScreen('home');
    },
    'back-to-profiles': () => Store.setScreen('admin_profiles'),
    'back-to-dashboard': () => Store.setScreen('admin_dashboard')
};

/**
 * Botones de retroceso y acciones generales.
 * @param {Element} boton Elemento con data-action
 */
function ejecutarAccionDeBoton(boton) {
    const accion = boton.getAttribute('data-action');
    if (Object.hasOwn(ACCIONES_DE_BOTON, accion)) ACCIONES_DE_BOTON[accion]();
}

/** Botón de acceso del personal en el inicio: con sesión va a su pantalla y sin ella al ingreso. */
function irAlAccesoDelPersonal() {
    const esPersonal = Store.sesion && Store.sesion.rol !== 'Cliente';
    Store.setScreen(esPersonal ? ROLES[Store.sesion.rol].inicio : 'admin_auth');
}

/**
 * Selección de categoría desde el carrusel superior.
 * @param {Element} boton Categoría elegida
 */
function verCategoria(boton) {
    Store.selectedCategory = boton.getAttribute('data-select-category');
    Store.setScreen('category');
}

/** Abre la pantalla de búsqueda vacía y deja el cursor listo para escribir. */
function abrirBusqueda() {
    Store.searchQuery = '';
    Store.setScreen('search');
    document.getElementById('input-busqueda')?.focus();
}

/**
 * Filtra los productos y devuelve el cursor al buscador, que se acaba de volver a pintar.
 * @param {string} texto Lo escrito en el buscador
 */
function buscarEnElMenu(texto) {
    Store.searchQuery = texto;
    renderApp();
    const newInput = document.getElementById('input-busqueda');
    if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(texto.length, texto.length);
    }
}


// ===== manejadores/carrito.js =====



// Menú y carrito

/**
 * Abre el modal de opciones del producto, si está en el catálogo.
 * @param {string} id Identificador del producto
 */
function abrirOpcionesDeProducto(id) {
    const prod = Store.products.find(p => p.id === id);
    if (prod) Store.openProductModal(prod);
}

/**
 * Botón de agregar: abre las opciones sin que el clic llegue a nada más.
 * @param {Element} boton Elemento con data-add-product-id
 * @param {Event} e Evento de clic
 */
function agregarProducto(boton, e) {
    e.stopPropagation();
    abrirOpcionesDeProducto(boton.getAttribute('data-add-product-id'));
}

/**
 * Quita un producto del carrito.
 * @param {Element} boton Elemento con data-cart-remove
 */
function devolverDelCarrito(boton) {
    Store.removeCartItem(boton.getAttribute('data-cart-remove'));
    showGlobalToast('Producto devuelto del carrito');
}

/** Guarda la nota para cocina antes de que el modal de producto se vuelva a pintar. */
function conservarNotaDeCocina() {
    const noteInput = document.getElementById('modal-kitchen-note');
    if (noteInput && Store.productModal) Store.productModal.note = noteInput.value;
}

// Modal "¿Cómo lo quieres?"

/**
 * Elige el tipo de arepa o el tamaño de la bebida.
 * @param {Element} boton Elemento con data-set-option
 */
function elegirOpcion(boton) {
    conservarNotaDeCocina();
    // Al elegir, el desplegable de tamaños se cierra
    Store.productModal.tamanoAbierto = false;
    Store.setModalOption(boton.getAttribute('data-set-option'), boton.getAttribute('data-value'));
}

/** Abre o cierra el desplegable de tamaños de la bebida. */
function alternarTamanos() {
    conservarNotaDeCocina();
    Store.setModalOption('tamanoAbierto', !Store.productModal.tamanoAbierto);
}

/**
 * Suma o resta un añadido del producto.
 * @param {Element} boton Elemento con data-addon y data-addon-delta
 */
function cambiarAnadido(boton) {
    conservarNotaDeCocina();
    Store.cambiarAnadido(boton.dataset.addon, Number(boton.dataset.addonDelta));
}

/** Devuelve la cantidad y los adicionales del modal a como estaban. */
function reiniciarCantidad() {
    conservarNotaDeCocina();
    Store.resetProductModalQty();
}

/**
 * Suma o resta unidades en el modal de producto.
 * @param {Element} boton Elemento con data-modal-qty-delta
 */
function cambiarCantidad(boton) {
    const delta = parseInt(boton.getAttribute('data-modal-qty-delta'), 10) || 0;
    conservarNotaDeCocina();
    Store.updateProductModalQty(delta);
}

/** Agrega al carrito el producto personalizado. */
function confirmarAlCarrito() {
    conservarNotaDeCocina();
    const prodName = Store.selectedProduct
        ? (Store.selectedProduct.title || Store.selectedProduct.name)
        : 'Producto';
    Store.confirmAddProductModal();
    showGlobalToast(`¡${prodName} agregado al carrito!`);
}


// ===== manejadores/pedidos.js =====




/**
 * Decide qué ventana se abre al pedir: hace falta una mesa abierta o una cuenta de cliente.
 * @returns {string} Nombre del modal
 */
function modalParaPedir() {
    if (Store.mesa && Store.mesa.estado === 'Aprobada') return 'order_invoice';
    if (Store.sesion && Store.sesion.rol === 'Cliente') return 'delivery_question';
    if (Store.mesa && Store.mesa.estado === 'Pendiente') return 'mesa_estado';
    return 'pedir_requisito';
}

/** Botón Hacer pedido del carrito. */
function hacerPedido() {
    if (Store.cartItems.length === 0) {
        showGlobalToast('Tu carrito está vacío');
        return;
    }
    Store.setModal(modalParaPedir());
}

// Domicilio y envío del pedido

/**
 * Respuesta a "¿Será domicilio?".
 * @param {boolean} esDomicilio true si el pedido va a domicilio
 */
function elegirEntrega(esDomicilio) {
    Store.isDelivery = esDomicilio;
    Store.setModal(esDomicilio ? 'delivery_address' : 'order_invoice');
}

/** Guarda la dirección del domicilio y pasa a la factura. */
function guardarDireccion() {
    const direccion = leerCampo('input-delivery-address');
    if (direccion.length < 5) {
        showGlobalToast('Escribe la dirección completa: calle, número y barrio');
        return;
    }
    Store.deliveryAddress = direccion;
    Store.setModal('order_invoice');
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

/**
 * Vacía el carrito y avisa el número del pedido.
 * @param {{numero: number}} r Respuesta del servidor
 */
function terminarPedidoEnviado(r) {
    Store.cartItems = [];
    Store.setModal(null);
    Store.setScreen('home');
    mostrarAvisoGrande('ok', 'Pedido enviado', [`Pedido ${r.numero} enviado. Ventas lo revisará en un momento.`]);
}

/**
 * Explica por qué no se envió el pedido; si la mesa ya no está abierta la marca como cerrada.
 * @param {Error & {estado?: number}} error Error de la petición
 * @param {HTMLButtonElement} boton Botón Enviar pedido
 * @param {HTMLElement} errorMsg Párrafo del error
 */
function mostrarFalloDePedido(error, boton, errorMsg) {
    boton.disabled = false;
    if (error.estado === 403 && Store.mesa) {
        Store.guardarMesa({ ...Store.mesa, estado: 'Cerrada', token: null, mensaje: error.message });
        Store.setModal('mesa_estado');
        return;
    }
    mostrarErrorEn(errorMsg, error.message);
}

/**
 * Envía el pedido del carrito al servidor.
 * @param {HTMLButtonElement} boton Botón Enviar pedido
 */
function enviarPedidoDelCarrito(boton) {
    const nombreInput = document.getElementById('input-customer-name');
    if (nombreInput) Store.customerName = nombreInput.value;
    const errorMsg = document.getElementById('pedido-error');
    const pedido = armarPedido();
    if (pedido.tokenMesa && pedido.nombre.length < 2) {
        mostrarErrorEn(errorMsg, 'Escribe tu nombre para entregarte el pedido');
        return;
    }
    boton.disabled = true;
    enviarPedido(pedido)
        .then(terminarPedidoEnviado)
        .catch(error => mostrarFalloDePedido(error, boton, errorMsg));
}


// ===== manejadores/mesas.js =====




// Mesa por QR: solicitud, espera de aprobación, unirse con código y vigilancia del estado

const CODIGO_QR = /^[a-f0-9]{12}$/;
let lectorQr = null;
let vigilanciaMesa = null;

// Mesa del cliente

/**
 * Guarda la mesa a la que el cliente se unió y empieza a vigilarla.
 * @param {{token: string, codigoAcceso: string}} r Respuesta del servidor
 */
function entrarALaMesa(r) {
    Store.guardarMesa({
        ...Store.mesa,
        token: r.token,
        estado: 'Aprobada',
        codigoAcceso: r.codigoAcceso,
        mensaje: null
    });
    Store.setModal('mesa_estado');
    vigilarMesa();
}

/** Se une a una mesa ocupada con el código de 4 dígitos. */
function unirseConCodigo() {
    const codigo = document.getElementById('input-codigo-mesa').value.trim();
    const errorMsg = document.getElementById('mesa-error');
    if (!/^[0-9]{4}$/.test(codigo)) {
        mostrarErrorEn(errorMsg, 'Escribe los 4 dígitos del código');
        return;
    }
    unirseAMesa(Store.mesa.codigoQr, codigo)
        .then(entrarALaMesa)
        .catch(error => mostrarErrorEn(errorMsg, error.message));
}

/** Olvida la mesa que ya se cerró. */
function olvidarMesa() {
    Store.guardarMesa(null);
    Store.setModal(null);
}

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
    // Video y marco cuadrados, para que el marco coincida con el recuadro de la ventana
    const marco = (ancho, alto) => {
        const lado = Math.floor(Math.min(ancho, alto) * 0.7);
        return { width: lado, height: lado };
    };
    lectorQr.start({ facingMode: 'environment' }, { fps: 10, aspectRatio: 1, qrbox: marco }, async (texto) => {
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

/** Cierra la ventana abierta y apaga la cámara si estaba leyendo un QR. */
function cerrarModal() {
    detenerEscaner();
    Store.setModal(null);
}


// ===== manejadores/cuenta.js =====





// Cuenta del cliente

/**
 * Cambia entre ingresar y crear cuenta.
 * @param {Element} boton Pestaña elegida
 */
function cambiarModoDeCuenta(boton) {
    Store.modoCuenta = boton.getAttribute('data-modo-cuenta');
    renderApp();
}

/**
 * Reúne lo escrito en el formulario de cuenta.
 * @param {boolean} registro true si se está creando la cuenta
 * @returns {object} Correo y contraseña, y los datos personales en el registro
 */
function leerDatosDeCuenta(registro) {
    const datos = {
        email: leerCampo('cliente-email'),
        password: document.getElementById('cliente-password').value
    };
    if (registro) {
        Object.assign(
            datos,
            {
                nombres: leerCampo('cliente-nombres'),
                apellidos: leerCampo('cliente-apellidos'),
                telefono: leerCampo('cliente-telefono')
            }
        );
    }
    return datos;
}

/**
 * Revisa los datos que solo pide el registro.
 * @param {object} datos Datos del formulario
 * @returns {string|null} Primer error, o null si están bien
 */
function errorDeRegistro(datos) {
    if (datos.nombres.length < 2 || datos.apellidos.length < 2) return 'Escribe tus nombres y apellidos';
    if (!/^3[0-9]{9}$/.test(datos.telefono)) return 'El celular debe tener 10 dígitos y empezar por 3';
    if (datos.password.length < 8) return 'La contraseña debe tener al menos 8 caracteres';
    return null;
}

/**
 * Revisa el formulario de cuenta antes de enviarlo.
 * @param {object} datos Datos del formulario
 * @param {boolean} registro true si se está creando la cuenta
 * @returns {string|null} Primer error, o null si se puede enviar
 */
function errorDeCuenta(datos, registro) {
    const error = registro ? errorDeRegistro(datos) : null;
    if (error) return error;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(datos.email)) return 'El correo no es válido';
    if (!datos.password) return 'Escribe tu contraseña';
    return null;
}

/**
 * Abre la sesión que devuelve el servidor desde el formulario de cuenta.
 * @param {{usuario: object, token: string}} sesion Respuesta del servidor
 */
function abrirSesionDeCuenta({ usuario, token }) {
    Store.iniciarSesion(usuario, token);
    if (usuario.rol === 'Cliente') {
        Store.setScreen('cart');
        showGlobalToast(`Hola, ${usuario.nombre}`);
    } else {
        Store.setScreen(ROLES[usuario.rol].inicio);
    }
}

/**
 * Ingresa o registra al cliente con lo escrito en el formulario.
 * @param {HTMLButtonElement} boton Botón de envío
 */
function enviarCuentaDeCliente(boton) {
    const errorMsg = document.getElementById('cliente-error');
    const registro = Store.modoCuenta === 'registro';
    const datos = leerDatosDeCuenta(registro);
    const invalido = errorDeCuenta(datos, registro);
    if (invalido) {
        mostrarErrorEn(errorMsg, invalido);
        return;
    }
    boton.disabled = true;
    (registro ? registrarCliente(datos) : iniciarSesion(datos.email, datos.password))
        .then(abrirSesionDeCuenta)
        .catch(error => liberarBotonConError(boton, errorMsg, error.message));
}


// ===== app.js =====




// Manejadores por tema










// Gestión global de eventos
let eventsInitialized = false;

// Selector y acción de cada clic. Se revisan en este orden y gana el primero que coincida con el elemento
// o con alguno de sus padres, por eso el orden importa: varios selectores pueden coincidir.
const ACCIONES_DE_CLIC = [
    // Navegación
    ['[data-nav]', irAPantalla],
    ['[data-action]', ejecutarAccionDeBoton],
    ['#btn-go-admin', irAlAccesoDelPersonal],
    ['[data-select-profile]', boton => Store.setScreen(boton.getAttribute('data-select-profile'))],
    ['[data-admin-dest]', boton => Store.setScreen(boton.getAttribute('data-admin-dest'))],
    ['[data-select-category]', verCategoria],
    ['#btn-abrir-busqueda', abrirBusqueda],
    // Menú y carrito
    ['[data-add-product-id]', agregarProducto],
    ['.product-card', tarjeta => abrirOpcionesDeProducto(tarjeta.getAttribute('data-product-id'))],
    ['[data-cart-remove]', devolverDelCarrito],
    ['[data-cart-qty-inc]', boton => Store.updateCartQty(boton.getAttribute('data-cart-qty-inc'), 1)],
    ['[data-cart-qty-dec]', boton => Store.updateCartQty(boton.getAttribute('data-cart-qty-dec'), -1)],
    ['#btn-hacer-pedido', hacerPedido],
    // Mesa y cuenta del cliente
    ['#btn-abrir-escaner, [data-abrir-escaner]', () => iniciarEscaner()],
    ['[data-cerrar-escaner]', cerrarModal],
    ['#btn-unirse-mesa', unirseConCodigo],
    ['[data-olvidar-mesa]', olvidarMesa],
    ['[data-modo-cuenta]', cambiarModoDeCuenta],
    ['#btn-cuenta-cliente', enviarCuentaDeCliente],
    // Personal
    ['[data-mesa-accion]', atenderMesa],
    ['[data-pedido-accion]', avanzarPedido],
    ['[data-pedido-elegir]', elegirPedidoDeCocina],
    ['[data-ventas-pestana]', elegirPestanaDeVentas],
    ['#btn-admin-auth-submit', ingresarPersonal],
    // Inventario
    ['#btn-inventory-toggle-delete', alternarModoEliminar],
    ['#btn-inventory-retry', reintentarInventario],
    ['#btn-inventory-new-product', () => Store.abrirFormularioProducto()],
    ['[data-edit-product-id]', editarProducto],
    [
        '[data-toggle-product-id]',
        boton => cambiarEstadoDeProducto(boton.dataset.toggleProductId, boton.dataset.activar === 'true')
    ],
    ['[data-delete-product-id]', eliminarDesdeBoton],
    ['[data-set-option]', elegirOpcion],
    ['[data-stock-delta]', boton => ajustarExistencias(boton.dataset.stockId, Number(boton.dataset.stockDelta))],
    // Reportes y roles
    ['#btn-toggle-reports-dropdown', alternarFiltroDeReportes],
    ['[data-select-report-filter]', elegirFiltroDeReportes],
    ['#btn-consultar-reporte', consultarRango],
    ['[data-toast]', boton => showGlobalToast(boton.getAttribute('data-toast'))],
    // Ventanas modales: cerrar, opciones del producto, domicilio y envío
    ['[data-modal-close]', cerrarModal],
    ['[data-addon-delta]', cambiarAnadido],
    ['#btn-toggle-tamano', alternarTamanos],
    ['[data-modal-qty-return]', reiniciarCantidad],
    ['[data-modal-qty-delta]', cambiarCantidad],
    ['#btn-modal-confirm-add', confirmarAlCarrito],
    ['#btn-delivery-yes', () => elegirEntrega(true)],
    ['#btn-delivery-no', () => elegirEntrega(false)],
    ['#btn-submit-delivery-address', guardarDireccion],
    ['#btn-enviar-pedido', enviarPedidoDelCarrito]
];

/**
 * Ejecuta la primera acción cuyo selector coincide con el elemento del clic.
 * @param {Event} e Evento de clic
 */
function manejarClic(e) {
    for (const [selector, accion] of ACCIONES_DE_CLIC) {
        const elemento = e.target.closest(selector);
        if (elemento) {
            accion(elemento, e);
            return;
        }
    }
}

// Entrada de texto, formularios y teclado

/**
 * Guarda lo que se escribe: búsqueda, nota para cocina y nombre en la factura.
 * @param {Event} e Evento de entrada
 */
function manejarEntrada(e) {
    if (e.target.id === 'input-busqueda') {
        buscarEnElMenu(e.target.value);
    } else if (e.target.id === 'modal-kitchen-note' && Store.productModal) {
        Store.productModal.note = e.target.value;
    } else if (e.target.id === 'input-customer-name') {
        Store.customerName = e.target.value;
    }
}

/**
 * Formulario de producto: se envía al servidor, que valida otra vez.
 * @param {Event} e Evento de envío
 */
function enviarFormulario(e) {
    if (e.target.id === 'form-producto') {
        e.preventDefault();
        guardarProducto(e.target);
    }
}

/**
 * Indica si el campo es el correo o la contraseña del ingreso del personal.
 * @param {Element} campo Elemento que recibe la escritura
 * @returns {boolean} true si pertenece al ingreso del personal
 */
function esCampoDeIngreso(campo) {
    return campo.id === 'admin-auth-password' || campo.id === 'admin-auth-email';
}

// Botón que se pulsa al dar Enter según dónde esté el cursor
const BOTONES_DE_ENTER = [
    [esCampoDeIngreso, 'btn-admin-auth-submit'],
    [campo => campo.id === 'input-delivery-address', 'btn-submit-delivery-address'],
    [campo => campo.closest('#form-cuenta-cliente'), 'btn-cuenta-cliente'],
    [campo => campo.id === 'input-codigo-mesa', 'btn-unirse-mesa']
];

/**
 * Envía con la tecla Enter los campos de ingreso, dirección, cuenta y código de mesa.
 * @param {Element} campo Elemento con el cursor
 */
function enviarConEnter(campo) {
    for (const [aplica, idBoton] of BOTONES_DE_ENTER) {
        if (aplica(campo)) document.getElementById(idBoton)?.click();
    }
}

/**
 * Accesos directos de teclado: Escape cierra el modal y Enter envía.
 * @param {KeyboardEvent} e Evento de teclado
 */
function manejarTecla(e) {
    if (e.key === 'Escape' && Store.activeModal) cerrarModal();
    if (e.key === 'Enter') enviarConEnter(e.target);
}

/**
 * Limpia el mensaje de error del ingreso al volver a escribir.
 * @param {Event} e Evento de entrada
 */
function ocultarErrorDeIngreso(e) {
    if (!esCampoDeIngreso(e.target)) return;
    const errorMsg = document.getElementById('admin-auth-error');
    if (errorMsg) errorMsg.classList.add('hidden');
}

/** Conecta una sola vez los eventos de la aplicación. */
function setupEvents() {
    if (eventsInitialized) return;
    const app = document.getElementById('app');
    if (!app) return;
    eventsInitialized = true;

    app.addEventListener('input', manejarEntrada);
    app.addEventListener('change', actualizarVistaDeImagen);
    app.addEventListener('submit', enviarFormulario);
    app.addEventListener('click', manejarClic);
    document.addEventListener('keydown', manejarTecla);
    app.addEventListener('input', ocultarErrorDeIngreso);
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
    cargarMenu();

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
