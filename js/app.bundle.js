// Todos los módulos de js/ en un solo archivo para abrir index.html sin servidor.
(function () {
"use strict";

// ===== components/icons.js =====
// Catálogo de íconos vectoriales SVG

const Icons = {
  // Flecha hacia la izquierda
  arrowLeft: (className = 'w-6 h-6', strokeWidth = 2.5) => `
    <svg xmlns="http://www.w3.org/2000/svg" class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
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
    if (norm.includes('bebida') || norm.includes('drink') || norm.includes('cafe')) return Icons.categoryBebida(className);
    if (norm.includes('frito') || norm.includes('empanada') || norm.includes('snack')) return Icons.categoryFritos(className);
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
    <svg xmlns="http://www.w3.org/2000/svg" class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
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
    <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 12h14"/>
      <path d="M12 5v14"/>
    </svg>
  `,
  minus: (className = 'w-4 h-4') => `
    <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 12h14"/>
    </svg>
  `,
  close: (className = 'w-5 h-5') => `
    <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18 6 6 18"/>
      <path d="m6 6 12 12"/>
    </svg>
  `,
  check: (className = 'w-5 h-5') => `
    <svg xmlns="http://www.w3.org/2000/svg" class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 6 9 17l-5-5"/>
    </svg>
  `,
  pencil: (className = 'w-4 h-4', strokeColor = 'currentColor') => `
    <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="${strokeColor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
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
    <div class="relative w-full h-full min-h-[600px] bg-[#C6471E] lg:bg-transparent overflow-hidden flex flex-col ${className}">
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

      <div class="relative z-10 w-full h-full lg:flex-1 flex flex-col ${contentClassName || 'items-center justify-center'}">
        ${contentHtml}
      </div>
    </div>
  `;
}


// ===== components/uiComponents.js =====

// Biblioteca de componentes de diseño UI de Comiglori

const UI = {
  // Botones con forma de píldora
  Button({ label = 'Botón', variant = 'solid-orange', id = '', onClick = '', extraClasses = '', disabled = false } = {}) {
    const variantStyles = {
      'solid-orange': 'bg-[#EE5622] text-white hover:brightness-105 active:bg-[#d84817]',
      'gradient-orange': 'bg-gradient-to-r from-[#FF2B00] via-[#FF6600] to-[#FF8C00] text-white hover:brightness-105 active:brightness-95',
      'burgundy': 'bg-[#581E19] text-white hover:brightness-110 active:bg-[#431713]',
      'grey': 'bg-[#7E7E7E] text-white hover:brightness-110 active:bg-[#6a6a6a]'
    };

    const style = variantStyles[variant] || variantStyles['solid-orange'];
    const idAttr = id ? `id="${id}"` : '';
    const clickAttr = onClick ? `onclick="${onClick}"` : '';
    const disabledAttr = disabled ? 'disabled opacity-50 cursor-not-allowed' : 'cursor-pointer active:scale-95';

    return `
      <button 
        ${idAttr} 
        ${clickAttr} 
        ${disabledAttr}
        class="inline-flex items-center justify-center px-7 py-2.5 rounded-full border-[2.5px] border-black font-poppins font-bold text-[15px] shadow-brutal-sm transition-all duration-150 select-none ${style} ${extraClasses}">
        ${label}
      </button>
    `;
  },

  // Casilla de verificación personalizada
  Checkbox({ checked = false, id = '', onChange = '', label = '', extraAttributes = '', extraClasses = '' } = {}) {
    const idAttr = id ? `id="${id}"` : '';
    const clickAttr = onChange ? `onclick="${onChange}"` : '';
    return `
      <div 
        ${idAttr} 
        ${clickAttr}
        ${extraAttributes}
        data-checked="${checked}"
        class="custom-checkbox-wrapper inline-flex items-center gap-2.5 cursor-pointer select-none group ${extraClasses}">
        <div class="check-icon-container transition-transform duration-150 group-active:scale-90 flex-shrink-0">
          ${checked ? Icons.checkboxChecked("w-[26px] h-[26px]") : Icons.checkboxUnchecked("w-[26px] h-[26px]")}
        </div>
        ${label ? `<span class="font-poppins text-[15px] font-medium text-black leading-snug">${label}</span>` : ''}
      </div>
    `;
  },

  // Botones circulares de regreso
  CircleBackButton({ variant = 'grey-filled', id = '', onClick = '', extraClasses = '' } = {}) {
    const idAttr = id ? `id="${id}"` : '';
    const clickAttr = onClick ? `onclick="${onClick}"` : '';
    const icon = variant === 'grey-filled'
      ? Icons.arrowBackGreyCircle("w-9 h-9")
      : Icons.arrowBackOutlineCircle("w-9 h-9");

    return `
      <button 
        ${idAttr} 
        ${clickAttr} 
        class="inline-flex items-center justify-center rounded-full active:scale-90 transition-transform duration-150 cursor-pointer ${extraClasses}">
        ${icon}
      </button>
    `;
  },

  // Barra de búsqueda
  SearchBar({ placeholder = 'Buscar', value = '', id = 'search_bar_input', onInput = '', onSearch = '' } = {}) {
    return `
      <div class="w-full h-[54px] bg-[#EFECE8] border border-[#E2DDD7] rounded-full px-4 flex items-center shadow-sm relative">
        <div class="cursor-pointer active:scale-90 transition-transform mr-2.5 flex-shrink-0" ${onSearch ? `onclick="${onSearch}"` : ''}>
          ${Icons.searchOrange("w-7 h-7")}
        </div>
        <input 
          id="${id}"
          type="text" 
          value="${value}"
          placeholder="${placeholder}"
          ${onInput ? `oninput="${onInput}"` : ''}
          class="w-full bg-transparent font-bagel text-[20px] text-black placeholder-[#D6CCC2] outline-none leading-none pt-0.5"
        />
      </div>
    `;
  },

  // Input de Contraseña / PIN con máscara de puntos
  PinInput({ dotsCount = 5, id = 'pin_input_mock' } = {}) {
    return `
      <div class="w-full h-[54px] bg-[#EFECE8] border border-[#E2DDD7] rounded-full px-4 flex items-center shadow-sm">
        <div class="cursor-pointer mr-3 flex-shrink-0">
          ${Icons.arrowBackGreyCircle("w-7 h-7")}
        </div>
        <div class="flex items-center gap-1.5 text-[#A09890] text-2xl tracking-widest font-black select-none">
          ${'•'.repeat(dotsCount)}
        </div>
      </div>
    `;
  },

  // Ítem de Categoría
  CategoryItem({ name = 'Categoría', active = false, icon = null, id = '', onClick = '' } = {}) {
    const idAttr = id ? `id="${id}"` : '';
    const clickAttr = onClick ? `onclick="${onClick}"` : '';
    const borderClass = active
      ? 'border-[2.5px] border-black shadow-brutal-sm scale-105'
      : 'border-[2.5px] border-black group-hover:shadow-brutal-sm group-hover:scale-105';
    const defaultIcon = Icons.getCategoryIcon(name, "w-[32px] h-[32px]");

    return `
      <div 
        ${idAttr} 
        ${clickAttr} 
        class="inline-flex flex-col items-center justify-center cursor-pointer select-none group w-[74px] flex-shrink-0">
        <div class="w-[58px] h-[58px] bg-[#EE5622] rounded-[20px] ${borderClass} flex items-center justify-center transition-all duration-150 active:scale-95 shadow-sm">
          ${icon || defaultIcon}
        </div>
        <span class="font-poppins text-[15px] ${active ? 'font-bold' : 'font-medium'} text-black mt-2 text-center truncate max-w-[78px] capitalize tracking-tight">
          ${name}
        </span>
      </div>
    `;
  },

  // Tarjeta de Producto
  ProductCard({
    id = '',
    name = 'Arepa con pollo',
    price = '0000-COP',
    image = './assets/img_arepa_pollo.jpg',
    variant = 'cream',
    onClick = ''
  } = {}) {
    const idAttr = id ? `id="${id}"` : '';
    const clickAttr = onClick ? `onclick="${onClick}"` : '';
    const bgClass = variant === 'peach' ? 'bg-[#F3DDD5]' : 'bg-[#EFE9E7]';

    return `
      <div 
        ${idAttr} 
        ${clickAttr}
        class="w-[191px] h-[162px] ${bgClass} rounded-[24px] border-[2.5px] border-black p-2 flex flex-col justify-between shadow-brutal cursor-pointer hover:scale-[1.02] active:scale-95 transition-all duration-150 select-none flex-shrink-0">
        <div class="w-full h-[84px] rounded-[16px] overflow-hidden border border-black/10 flex-shrink-0">
          <img src="${image}" alt="${name}" class="w-full h-full object-cover" />
        </div>
        <div class="px-1 pt-1 pb-0.5">
          <h4 class="font-poppins font-bold text-[14px] text-black leading-snug truncate">
            ${name}
          </h4>
          <span class="font-poppins text-[12px] text-[#7E7E7E] block mt-0.5">
            ${price}
          </span>
        </div>
      </div>
    `;
  },

  // Etiqueta / Tag
  Tag({ text = 'etiqueta', id = '' } = {}) {
    const idAttr = id ? `id="${id}"` : '';
    return `
      <span 
        ${idAttr} 
        class="inline-flex items-center justify-center h-[20px] bg-[#EE5622] text-white text-[11px] font-poppins font-semibold px-2.5 rounded-full select-none">
        ${text}
      </span>
    `;
  },

  // Selector de Cantidad
  QuantitySelector({ quantity = 1, id = 'qty_selector', onReturnAll = '', onMinus = '', onPlus = '' } = {}) {
    return `
      <div id="${id}" class="inline-flex items-center gap-1.5 h-[42px] bg-[#EFECE8] border border-black/20 rounded-full px-2 py-1 select-none">
        <button 
          ${onReturnAll ? `onclick="${onReturnAll}"` : ''} 
          class="h-[32px] bg-[#581E19] text-white text-[11.5px] font-poppins font-semibold px-3 rounded-full hover:brightness-110 active:scale-95 transition-all">
          Devolver todo
        </button>

        <button 
          ${onMinus ? `onclick="${onMinus}"` : ''} 
          class="w-[28px] h-[28px] bg-[#FF7E55] text-white rounded-full flex items-center justify-center font-bold text-[16px] hover:brightness-105 active:scale-90 transition-all">
          -
        </button>

        <div class="h-[30px] bg-[#FF7E55] text-white text-[11.5px] font-poppins font-semibold px-3 rounded-full flex items-center justify-center">
          <span class="qty-display">Cantidad: ${quantity}</span>
        </div>

        <button 
          ${onPlus ? `onclick="${onPlus}"` : ''} 
          class="w-[28px] h-[28px] bg-[#FF7E55] text-white rounded-full flex items-center justify-center font-bold text-[16px] hover:brightness-105 active:scale-90 transition-all">
          +
        </button>
      </div>
    `;
  },

  // Tarjeta de Ítem de Carrito
  CartItemCard({
    id = 'cart_item_card',
    name = 'Arepa con pollo',
    price = '0000-COP',
    image = './assets/img_arepa_pollo.jpg',
    tag = 'etiqueta',
    details = 'Sin detalles del usuario',
    quantity = 1,
    onReturnAll = '',
    onMinus = '',
    onPlus = ''
  } = {}) {
    return `
      <div id="${id}" class="w-full max-w-[420px] bg-[#EFE9E7] border-[1.5px] border-black rounded-[22px] p-4 shadow-brutal flex flex-col gap-3">
        <div class="flex items-center gap-3.5">
          <div class="w-[68px] h-[68px] rounded-[16px] overflow-hidden border-[1.5px] border-black flex-shrink-0">
            <img src="${image}" alt="${name}" class="w-full h-full object-cover" />
          </div>
          <div class="flex flex-col">
            <h3 class="font-poppins font-bold text-[18px] text-black leading-tight">
              ${name}
            </h3>
            <span class="font-poppins text-[14px] text-[#7E7E7E] mt-1 font-medium">
              ${price}
            </span>
          </div>
        </div>

        <div class="flex items-center gap-2">
          ${UI.Tag({ text: tag })}
          <span class="font-poppins text-[13px] text-[#888888] truncate">
            ${details}
          </span>
        </div>

        <div class="flex justify-center pt-1">
          ${UI.QuantitySelector({ quantity, onReturnAll, onMinus, onPlus })}
        </div>
      </div>
    `;
  },

  // Navegación Flotante
  FloatingNav({ activeTab = 'home', variant = 'capsule', id = 'nav_bar', onSelectHome = '', onSelectCart = '' } = {}) {
    if (variant === 'solid-orange') {
      return `
        <div id="${id}" class="w-[280px] h-[68px] bg-[#EE5622] border-[2.5px] border-black rounded-full p-2 flex items-center justify-around shadow-brutal select-none">
          <div class="flex flex-col items-center justify-center cursor-pointer text-white active:scale-95 transition-transform" ${onSelectHome ? `onclick="${onSelectHome}"` : ''}>
            ${Icons.homeHouse("w-7 h-6", "#FFFFFF")}
            <span class="font-poppins font-bold text-[11px] mt-0.5">HOME</span>
          </div>
          <div class="flex flex-col items-center justify-center cursor-pointer text-white active:scale-95 transition-transform" ${onSelectCart ? `onclick="${onSelectCart}"` : ''}>
            ${Icons.cartShopping("w-7 h-6", "#FFFFFF")}
            <span class="font-poppins font-bold text-[11px] mt-0.5">CARRITO</span>
          </div>
        </div>
      `;
    }

    if (variant === 'vertical-orange') {
      return `
        <div id="${id}" class="w-[84px] h-[68px] bg-[#EE5622] border-[2.5px] border-black rounded-[24px] flex flex-col items-center justify-center shadow-brutal cursor-pointer text-white active:scale-95 transition-transform select-none">
          ${Icons.homeHouse("w-7 h-6", "#FFFFFF")}
          <span class="font-poppins font-bold text-[11px] mt-0.5">HOME</span>
        </div>
      `;
    }

    if (variant === 'vertical-grey') {
      return `
        <div id="${id}" class="w-[84px] h-[68px] bg-[#EFE9E7] border-[2.5px] border-black rounded-[24px] flex flex-col items-center justify-center shadow-brutal cursor-pointer text-[#4A4A4A] active:scale-95 transition-transform select-none">
          ${Icons.homeHouse("w-7 h-6", "#4A4A4A")}
          <span class="font-poppins font-bold text-[11px] mt-0.5">HOME</span>
        </div>
      `;
    }

    // Variante 'capsule' por defecto
    const isHome = activeTab === 'home';
    return `
      <div id="${id}" class="w-[280px] h-[68px] bg-[#EFE9E7] border-[2.5px] border-black rounded-full p-1.5 flex items-center justify-between shadow-brutal select-none">
        <div 
          ${onSelectHome ? `onclick="${onSelectHome}"` : ''} 
          class="flex-1 h-full rounded-full flex flex-col items-center justify-center cursor-pointer transition-all duration-150 ${isHome ? 'bg-[#EE5622] text-white shadow-sm' : 'text-[#3A3A3A] hover:text-black'}">
          ${Icons.homeHouse("w-6 h-5", isHome ? "#FFFFFF" : "#3A3A3A")}
          <span class="font-poppins font-bold text-[11px] mt-0.5 leading-none">HOME</span>
        </div>

        <div 
          ${onSelectCart ? `onclick="${onSelectCart}"` : ''} 
          class="flex-1 h-full rounded-full flex flex-col items-center justify-center cursor-pointer transition-all duration-150 ${!isHome ? 'bg-[#EE5622] text-white shadow-sm' : 'text-[#3A3A3A] hover:text-black'}">
          ${Icons.cartShopping("w-6 h-5", !isHome ? "#FFFFFF" : "#3A3A3A")}
          <span class="font-poppins font-bold text-[11px] mt-0.5 leading-none">CARRITO</span>
        </div>
      </div>
    `;
  },

  // Barra de Checkout / Pedido por WhatsApp
  CheckoutBar({ total = '11,200 COP', id = 'checkout_bar', onWhatsappClick = '' } = {}) {
    return `
      <div id="${id}" class="w-full max-w-[340px] bg-[#1A1A1A] text-white rounded-[24px] p-4 flex items-center justify-between shadow-brutal select-none">
        <div class="flex flex-col">
          <span class="font-poppins text-[13px] text-white/80">total:</span>
          <span class="font-poppins font-bold text-[20px] text-white leading-tight">${total}</span>
        </div>

        <button 
          ${onWhatsappClick ? `onclick="${onWhatsappClick}"` : ''} 
          class="w-[157px] h-[54px] bg-[#82B38F] hover:bg-[#72A67F] active:scale-95 text-white rounded-[12px] flex flex-col items-center justify-center transition-all duration-150 shadow-sm cursor-pointer">
          <span class="font-poppins text-[12px] leading-tight">Pedir por</span>
          <div class="flex items-center gap-1.5 font-poppins font-bold text-[15px] leading-tight">
            <span>Whatsapp</span>
            ${Icons.whatsapp("w-4 h-4 text-white")}
          </div>
        </button>
      </div>
    `;
  },

  // Barra de Agregar al Carrito
  AddToCartBar({ total = '11,200 COP', id = 'add_to_cart_bar', onAddToCartClick = '' } = {}) {
    return `
      <div id="${id}" class="w-full max-w-[340px] h-[74px] bg-[#1A1A1A] text-white rounded-[24px] px-5 py-2 flex items-center justify-between shadow-brutal select-none">
        <div class="flex flex-col">
          <span class="font-poppins text-[13px] text-white/80">total:</span>
          <span class="font-poppins font-bold text-[18px] text-white leading-tight">${total}</span>
        </div>

        <button 
          ${onAddToCartClick ? `onclick="${onAddToCartClick}"` : ''} 
          class="h-[50px] bg-[#EE5622] hover:bg-[#D94716] active:scale-95 text-white rounded-full px-5 flex items-center justify-center font-poppins font-bold text-[14px] transition-all duration-150 shadow-sm cursor-pointer">
          Agregar al carrito
        </button>
      </div>
    `;
  },

  // Dropdown / Acordeón Personalizado
  CustomDropdown({
    id = 'custom_dropdown',
    title = 'Opciones',
    options = ["Opción1", "Opción1", "Opción1"],
    isOpen = false,
    onSelectOption = ''
  } = {}) {
    return `
      <div 
        id="${id}" 
        data-open="${isOpen}" 
        class="custom-dropdown-root w-full max-w-[320px] transition-all duration-200">
        <div class="dropdown-box ${isOpen ? 'bg-[#F8F6F5] border-2 border-black rounded-[18px] p-2.5 shadow-brutal space-y-2' : ''}">
          <div 
            class="flex items-center justify-between cursor-pointer select-none"
            onclick="const root = document.getElementById('${id}'); const nowOpen = root.dataset.open === 'true'; root.dataset.open = nowOpen ? 'false' : 'true'; root.querySelector('.dropdown-box').className = 'dropdown-box ' + (!nowOpen ? 'bg-[#F8F6F5] border-2 border-black rounded-[18px] p-2.5 shadow-brutal space-y-2' : ''); root.querySelector('.options-list').classList.toggle('hidden'); root.querySelector('.arrow-icon').innerHTML = !nowOpen ? window.UI_ICONS.dropdownChevronUp() : window.UI_ICONS.dropdownChevronDown();">
            
            <div class="h-[36px] bg-[#581E19] text-white font-poppins font-bold text-[14px] px-5 rounded-[14px] flex items-center justify-center">
              ${title}
            </div>

            <div class="w-[36px] h-[36px] bg-[#581E19] rounded-[14px] flex items-center justify-center text-white arrow-icon flex-shrink-0">
              ${isOpen ? Icons.dropdownChevronUp() : Icons.dropdownChevronDown()}
            </div>
          </div>

          <div class="options-list ${isOpen ? 'flex' : 'hidden'} flex-col gap-2 pt-1">
            ${options.map((opt, idx) => `
              <div 
                ${onSelectOption ? `onclick="${onSelectOption}('${opt}', ${idx})"` : ''} 
                class="h-[36px] bg-[#A84D47] hover:bg-[#963F39] active:scale-98 text-white font-poppins font-bold text-[14px] px-5 rounded-[14px] flex items-center cursor-pointer transition-all">
                ${opt}
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  // Tarjeta de Selección de Perfil
  ProfileCard({
    title = 'Cocina',
    avatarSrc = './assets/ic_perfil_cocina.png',
    id = 'profile_card_cocina',
    onClick = ''
  } = {}) {
    const idAttr = id ? `id="${id}"` : '';
    const clickAttr = onClick ? `onclick="${onClick}"` : '';

    return `
      <div 
        ${idAttr} 
        ${clickAttr} 
        class="w-[201px] h-[182px] bg-[#F9F4F0] border-[3px] border-black rounded-[41px] flex flex-col items-center justify-center shadow-brutal hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer select-none">
        <div class="w-[84px] h-[84px] rounded-[30px] border-[3px] border-black overflow-hidden bg-white flex items-center justify-center shadow-sm">
          <img src="${avatarSrc}" alt="${title}" class="w-full h-full object-cover" />
        </div>
        <span class="font-bagel text-[26px] text-black tracking-wide mt-2.5 leading-none">
          ${title}
        </span>
      </div>
    `;
  },

  // Tarjeta de Opciones de Producto
  ProductOptionsCard({
    title = '¿Cómo lo quieres?',
    addons = [
      { name: "Queso extra", price: 500, checked: false },
      { name: "Tocineta", price: 1000, checked: false }
    ],
    quantity = 1,
    kitchenHint = 'Mensaje para cocina',
    total = '5,000 COP',
    id = 'card_product_options'
  } = {}) {
    return `
      <div id="${id}" class="w-full max-w-[362px] bg-[#EFE9E7] rounded-[28px] border-[2px] border-black p-5 pt-6 pb-5 shadow-2xl flex flex-col select-none">
        <h2 class="font-poppins font-bold text-[25px] text-[#EE5622] leading-tight mb-2.5">
          ${title}
        </h2>

        <h3 class="font-poppins font-bold text-[17px] text-black mb-2">
          Adicionales
        </h3>

        <div class="flex flex-col space-y-2 mb-3">
          ${addons.map(a => UI.Checkbox({
            checked: a.checked,
            label: `${a.name} (+${a.price.toLocaleString('en-US')} COP)`
          })).join('')}
        </div>

        <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">
          Ahora tienes:
        </h3>

        <div class="flex items-center gap-1.5 mb-3">
          <span class="inline-flex items-center justify-center h-[22px] bg-[#EE5622] text-white text-[11.5px] font-poppins font-semibold px-2.5 rounded-full">
            x${quantity}
          </span>
        </div>

        <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">
          Cantidad
        </h3>

        <div class="inline-flex items-center gap-1.5 h-[42px] border-[1.5px] border-black rounded-[14px] px-1 py-0.5 select-none self-start mb-3">
          <button type="button" class="h-[32px] bg-[#581E19] text-white text-[11.5px] font-poppins px-3 rounded-full flex items-center justify-center">
            Devolver todo
          </button>
          <button type="button" class="w-[28px] h-[32px] bg-[#EE5622] text-white text-[16px] font-poppins font-bold rounded-full flex items-center justify-center">
            -
          </button>
          <div class="h-[32px] bg-[#EE5622] text-white text-[11.5px] font-poppins font-semibold px-3 rounded-full flex items-center justify-center">
            Cantidad: ${quantity}
          </div>
          <button type="button" class="w-[28px] h-[32px] bg-[#EE5622] text-white text-[16px] font-poppins font-bold rounded-full flex items-center justify-center">
            +
          </button>
        </div>

        <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">
          Detalles
        </h3>

        <input
          type="text"
          placeholder="${kitchenHint}"
          class="w-full h-[44px] bg-white border-[1.5px] border-black rounded-full px-4 font-poppins text-[14px] text-black placeholder-[#9E9E9E] outline-none shadow-sm mb-4"
        />

        <div class="w-full bg-[#1A1A1A] text-white rounded-[24px] p-3.5 pl-5 pr-3 flex items-center justify-between shadow-xl select-none">
          <div class="flex flex-col">
            <span class="font-poppins text-[12px] text-[#A0A0A0] block leading-tight">total:</span>
            <span class="font-poppins font-bold text-[18px] text-white block leading-tight mt-0.5">
              ${total}
            </span>
          </div>
          <button type="button" class="h-[46px] bg-[#EE5622] text-white font-poppins font-bold text-[14px] px-5 rounded-full flex items-center justify-center shadow">
            Agregar al carrito
          </button>
        </div>
      </div>
    `;
  }
};

// Exponer íconos y componentes globalmente para callbacks en línea
if (typeof window !== 'undefined') {
  window.UI = UI;
  window.UI_ICONS = Icons;
}


// ===== components/floatingNav.js =====

// Barra de navegación flotante inferior
function floatingNav(activeTab = 'home', cartCount = 1, isEmbedded = false) {
  const isHome = activeTab === 'home';
  const isCart = activeTab === 'cart';

  const content = `
    <div class="w-[280px] h-[64px] bg-[#EFE9E7] rounded-full p-1.5 flex items-center justify-between border-[2.5px] border-black shadow-brutal select-none">
      <button
        type="button"
        data-nav="home"
        class="flex-1 h-full rounded-full flex flex-col items-center justify-center cursor-pointer transition-all duration-150 ${
          isHome
            ? 'bg-[#EE5622] text-white shadow-sm'
            : 'text-[#3A3A3A] hover:text-black'
        }"
        aria-label="Inicio"
      >
        ${Icons.homeHouse("w-6 h-5", isHome ? "#FFFFFF" : "#3A3A3A")}
        <span class="font-poppins font-bold text-[10.5px] mt-0.5 leading-none">HOME</span>
      </button>

      <button
        type="button"
        data-nav="cart"
        class="relative flex-1 h-full rounded-full flex flex-col items-center justify-center cursor-pointer transition-all duration-150 ${
          isCart
            ? 'bg-[#EE5622] text-white shadow-sm'
            : 'text-[#3A3A3A] hover:text-black'
        }"
        aria-label="Carrito de compras"
      >
        ${Icons.cartShopping("w-6 h-5", isCart ? "#FFFFFF" : "#3A3A3A")}
        <span class="font-poppins font-bold text-[10.5px] mt-0.5 leading-none">CARRITO</span>
        ${
          cartCount > 0
            ? `<span class="absolute top-1 right-3 bg-[#EE5622] text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center border-[1.5px] border-black leading-none ${isCart ? 'bg-black text-white border-white' : ''}">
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


// ===== store.js =====
// Store global y datos del estado de la aplicación

// Formato de precio en pesos colombianos
const precioCOP = (v) => `${Number(v).toLocaleString('en-US')}-COP`;

// Escapa texto escrito por el usuario antes de insertarlo en el HTML
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const STOCK_CRITICO = 5;

// Catálogo inicial de productos
const INITIAL_PRODUCTS = [
  { id: '1', name: 'Arepa con carne', title: 'Arepa con carne', category: 'Arepas', subcategory: 'Rellenas', price: 5000, priceStr: precioCOP(5000), image: './assets/productos/arepa-carne.jpg', stock: 3, tipo: 'arepa', popular: true,
    description: 'Arepa de maíz asada rellena de carne desmechada, queso costeño y salsa de la casa.' },
  { id: '2', name: 'Arepa con queso', title: 'Arepa con queso', category: 'Arepas', subcategory: 'Rellenas', price: 3000, priceStr: precioCOP(3000), image: './assets/productos/arepa-queso.jpg', stock: 18, tipo: 'arepa', popular: true,
    description: 'Arepa asada rellena de queso mozzarella derretido y mantequilla.' },
  { id: '3', name: 'Arepa con pollo', title: 'Arepa con pollo', category: 'Arepas', subcategory: 'Rellenas', price: 5000, priceStr: precioCOP(5000), image: './assets/productos/arepa-pollo.jpg', stock: 12, tipo: 'arepa', popular: true,
    description: 'Arepa rellena de pollo desmechado en salsa criolla con ensalada fresca.' },
  { id: '4', name: 'Arepa trifásica', title: 'Arepa trifásica', category: 'Arepas', subcategory: 'Rellenas', price: 6000, priceStr: precioCOP(6000), image: './assets/productos/arepa-pollo.jpg', stock: 9, tipo: 'arepa', popular: false,
    description: 'Arepa con carne, pollo y queso para los de buen apetito.' },
  { id: '5', name: 'Simple', title: 'Simple', category: 'Arepas', subcategory: 'Sin relleno', price: 500, priceStr: precioCOP(500), image: './assets/productos/arepa-simple.jpg', stock: 40, tipo: 'simple', popular: false,
    description: 'Tradicional arepa de maíz blanco asada al punto.' },
  { id: '6', name: 'Aliñada', title: 'Aliñada', category: 'Arepas', subcategory: 'Sin relleno', price: 1300, priceStr: precioCOP(1300), image: './assets/productos/arepa-alinada.jpg', stock: 24, tipo: 'simple', popular: false,
    description: 'Arepa asada con aliños tradicionales y queso campesino.' },
  { id: '7', name: 'Jugo Hit', title: 'Jugo Hit', category: 'Bebidas', subcategory: 'Frías', price: 1000, priceStr: precioCOP(1000), image: './assets/productos/jugo-hit.jpg', stock: 30, tipo: 'simple', popular: false,
    description: 'Jugo Hit personal bien frío.' },
  { id: '8', name: 'Jugo natural', title: 'Jugo natural', category: 'Bebidas', subcategory: 'Frías', price: 3000, priceStr: precioCOP(3000), image: './assets/productos/jugo-natural.jpg', stock: 15, tipo: 'bebida', popular: false,
    description: 'Jugo de fruta natural preparado al momento.' },
  { id: '9', name: 'Café negro', title: 'Café negro', category: 'Bebidas', subcategory: 'Calientes', price: 700, priceStr: precioCOP(700), image: './assets/productos/cafe-negro.jpg', stock: 60, tipo: 'bebida', popular: true,
    description: 'Café 100% colombiano recién colado.' },
  { id: '10', name: 'Café con leche', title: 'Café con leche', category: 'Bebidas', subcategory: 'Calientes', price: 1000, priceStr: precioCOP(1000), image: './assets/productos/cafe-leche.jpg', stock: 45, tipo: 'bebida', popular: false,
    description: 'Café colombiano con leche espumada.' },
  { id: '11', name: 'Chocolate', title: 'Chocolate', category: 'Bebidas', subcategory: 'Calientes', price: 1700, priceStr: precioCOP(1700), image: './assets/productos/chocolate.jpg', stock: 35, tipo: 'bebida', popular: true,
    description: 'Chocolate caliente espumoso preparado con leche.' },
  { id: '12', name: 'Empanada criolla', title: 'Empanada criolla', category: 'Fritos', subcategory: 'Empanadas', price: 2500, priceStr: precioCOP(2500), image: './assets/img_empanada.jpg', stock: 20, tipo: 'simple', popular: false,
    description: 'Empanada frita rellena de carne, papa criolla y guiso.' },
  { id: '13', name: 'Empanada de pollo', title: 'Empanada de pollo', category: 'Fritos', subcategory: 'Empanadas', price: 2500, priceStr: precioCOP(2500), image: './assets/img_empanada.jpg', stock: 20, tipo: 'simple', popular: false,
    description: 'Empanada dorada rellena de pollo y finas hierbas.' },
];

// Fotos de las categorías
const CATEGORY_IMAGES = { Arepas: './assets/productos/cat-arepas.jpg', Bebidas: './assets/productos/cat-bebidas.jpg', Fritos: './assets/productos/cat-fritos.jpg' };

const CATEGORIES = ['Arepas', 'Bebidas', 'Fritos'];

// Objeto Store Principal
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
  adminPassword: '1234567',

  // Lista dinámica de categorías
  categories: ['Arepas', 'Bebidas', 'Fritos'],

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
    addons: {
      queso: false,
      tocineta: false
    },
    note: ''
  },

  // Catálogo activo de productos
  products: [...INITIAL_PRODUCTS],

  // Elementos en el carrito de compras
  cartItems: [
    {
      id: 'c1',
      title: 'Arepa con queso',
      price: 3000,
      priceStr: '3,000-COP',
      qty: 1,
      tag: null,
      details: 'Sin detalles del usuario',
      image: './assets/productos/arepa-queso.jpg'
    },
    {
      id: 'c2',
      title: 'Arepa con pollo',
      price: 5500,
      priceStr: '5,500-COP',
      qty: 1,
      tag: '+Queso',
      details: 'Sin detalles del usuario',
      image: './assets/productos/arepa-pollo.jpg'
    },
    {
      id: 'c3',
      title: 'Chocolate',
      price: 1700,
      priceStr: '1,700-COP',
      qty: 1,
      tag: 'Mediano',
      details: 'Sin azúcar por favor.',
      image: './assets/productos/chocolate.jpg'
    }
  ],

  // Cola de pedidos en Cocina
  kitchenOrders: [
    {
      id: 'k1',
      title: 'Arepa con pollo',
      time: '3:50pm',
      image: './assets/productos/arepa-pollo.jpg'
    },
    {
      id: 'k2',
      title: 'Arepa con queso',
      time: '4:00pm',
      image: './assets/productos/arepa-queso.jpg'
    },
    {
      id: 'k3',
      title: 'Empanada',
      time: '4:15pm',
      image: './assets/img_empanada.jpg'
    }
  ],

  // Cola de órdenes en Ventas
  salesOrders: [
    {
      id: 's1',
      title: 'Arepa con pollo',
      client: 'Alma marce',
      time: '3:50pm',
      addon: 'Queso extra',
      delivery: 'Sin envío',
      image: './assets/productos/arepa-pollo.jpg'
    },
    {
      id: 's2',
      title: 'Arepa con queso',
      client: 'Carlos Ruiz',
      time: '4:05pm',
      addon: 'Carne extra',
      delivery: 'Con envío',
      image: './assets/productos/arepa-queso.jpg'
    }
  ],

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
      this.productModal = { quantity: 1, addons: { queso: false, carne: false }, tipo: 'Aliñada', tamano: 'Mediano', note: '' };
    }
    if (this.productModal.addons[addon] !== undefined) {
      this.productModal.addons[addon] = !this.productModal.addons[addon];
      this.notify();
    }
  },

  // Incrementar o decrementar la cantidad en el modal de producto
  updateProductModalQty(delta) {
    if (!this.productModal) {
      this.productModal = { quantity: 1, addons: { queso: false, carne: false }, tipo: 'Aliñada', tamano: 'Mediano', note: '' };
    }
    this.productModal.quantity = Math.max(1, this.productModal.quantity + delta);
    this.notify();
  },

  // Reiniciar la cantidad y adicionales en el modal
  resetProductModalQty() {
    if (!this.productModal) {
      this.productModal = { quantity: 1, addons: { queso: false, carne: false }, tipo: 'Aliñada', tamano: 'Mediano', note: '' };
    }
    this.productModal.quantity = 1;
    this.productModal.addons = { queso: false, tocineta: false };
    this.notify();
  },

  // Opciones de "¿Cómo lo quieres?" según el tipo de producto
  TIPOS_AREPA: [{ nombre: 'Aliñada', ajuste: 0 }, { nombre: 'Simple', ajuste: -200 }],
  ANADIDOS: [{ clave: 'carne', nombre: 'Carne extra', precio: 1000, etiqueta: '+Carne' }, { clave: 'queso', nombre: 'Queso extra', precio: 500, etiqueta: '+Queso' }],
  TAMANOS: [{ nombre: 'Pequeño', ajuste: -300 }, { nombre: 'Mediano', ajuste: 0 }, { nombre: 'Grande', ajuste: 500 }],

  // Precio unitario y etiquetas del producto con las opciones elegidas
  calcularOpciones(p = this.selectedProduct, m = this.productModal) {
    let precio = p.price; const etiquetas = [];
    if (p.tipo === 'arepa') {
      const t = this.TIPOS_AREPA.find(x => x.nombre === m.tipo) || this.TIPOS_AREPA[0];
      precio += t.ajuste; if (t.ajuste) etiquetas.push(t.nombre);
      this.ANADIDOS.forEach(a => { if (m.addons[a.clave]) { precio += a.precio; etiquetas.push(a.etiqueta); } });
    } else if (p.tipo === 'bebida') {
      const t = this.TAMANOS.find(x => x.nombre === m.tamano) || this.TAMANOS[1];
      precio += t.ajuste; etiquetas.push(t.nombre);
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
    this.cartItems.push({
      id: 'c_' + Date.now(),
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

  // Aviso superpuesto de gestión
  avisoGestion: null,
  mostrarAviso(tipo) {
    this.avisoGestion = tipo;
    this.notify();
    clearTimeout(this._avisoTimer);
    this._avisoTimer = setTimeout(() => { this.avisoGestion = null; this.notify(); }, 1800);
  },

  // Registrar el pedido del cliente: llega a Ventas como pendiente
  registrarPedido(cliente, conDomicilio) {
    const hora = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/\s/g, '').toLowerCase();
    this.cartItems.forEach((item, i) => {
      this.salesOrders.push({
        id: 's_' + Date.now() + '_' + i,
        title: item.title,
        client: cliente || 'Cliente',
        time: hora,
        addon: item.tag || (item.details !== 'Sin detalles del usuario' ? item.details : 'Sin adiciones'),
        delivery: conDomicilio ? 'Con envío' : 'Sin envío',
        image: item.image
      });
    });
  },

  // Marcar orden completada en Cocina
  markKitchenOrderDone() {
    if (this.kitchenOrders.length > 0) {
      this.kitchenOrders.shift();
      this.mostrarAviso('realizado');
    }
  },

  // Ventas: aceptar envía el pedido a la cola de cocina; rechazar lo
  handleSalesAction(id, aceptar = true) {
    const pedido = this.salesOrders.find(o => o.id === id);
    this.salesOrders = this.salesOrders.filter(o => o.id !== id);
    if (pedido && aceptar) {
      this.kitchenOrders.push({ id: 'k_' + id, title: pedido.title, time: pedido.time, image: pedido.image });
    }
    this.mostrarAviso(aceptar ? 'agregado' : 'cancelado');
  },

  // Inventario: sumar o restar existencias
  ajustarStock(id, delta) {
    const p = this.products.find(x => x.id === id);
    if (p) { p.stock = Math.max(0, (p.stock || 0) + delta); this.notify(); }
  }
};


// ===== components/modals.js =====



// Renderizador de ventanas modales y diálogos flotantes
function renderModals() {
  if (!Store.activeModal) return '';

  // Modal 1: personalización de producto
  if (Store.activeModal === 'product_options') {
    const p = Store.selectedProduct || Store.products[0];
    const state = Store.productModal || { quantity: 1, addons: { queso: false, carne: false }, tipo: 'Aliñada', tamano: 'Mediano', note: '' };
    const { precio, etiquetas } = Store.calcularOpciones(p, state);
    const totalFormatted = `${(precio * state.quantity).toLocaleString('en-US')} COP`;
    const chip = (activo) => `h-[34px] px-4 rounded-full border-[2px] border-black font-poppins font-semibold text-[13px] cursor-pointer transition-all active:scale-95 ${activo ? 'bg-[#EE5622] text-white' : 'bg-white text-black'}`;

    return `
      <div id="modal-product-options-overlay" class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 select-none">
        <div class="absolute inset-0" data-modal-close="true"></div>
        <div class="relative w-full max-w-[362px] max-h-[92vh] overflow-y-auto no-scrollbar bg-[#EFE9E7] rounded-[28px] border-[2px] border-black p-5 pt-6 pb-5 shadow-2xl flex flex-col z-10">

          <h2 class="font-poppins font-bold text-[25px] text-[#EE5622] leading-tight mb-1">¿Cómo lo quieres?</h2>
          <p class="font-poppins font-semibold text-[15px] text-black mb-2.5">${esc(p.title)}</p>

          <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Ahora tienes:</h3>
          <div class="flex flex-wrap items-center gap-1.5 mb-3">
            ${etiquetas.map(t => `<span class="inline-flex items-center h-[22px] bg-[#EE5622] text-white text-[11.5px] font-poppins font-semibold px-2.5 rounded-full">${t}</span>`).join('')}
            <span class="inline-flex items-center h-[22px] bg-[#EE5622] text-white text-[11.5px] font-poppins font-semibold px-2.5 rounded-full">x${state.quantity}</span>
          </div>

          ${p.tipo === 'arepa' ? `
            <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Tipo de arepa</h3>
            <div class="flex gap-2 mb-3">
              ${Store.TIPOS_AREPA.map(t => `<button type="button" data-set-option="tipo" data-value="${t.nombre}" class="${chip(state.tipo === t.nombre)}">${t.nombre}${t.ajuste ? ` (${t.ajuste.toLocaleString('en-US')})` : ''}</button>`).join('')}
            </div>
            <h3 class="font-poppins font-bold text-[17px] text-black mb-2">Añadidos</h3>
            <div class="flex flex-col space-y-2.5 mb-3">
              ${Store.ANADIDOS.map(a => UI.Checkbox({ checked: state.addons[a.clave], label: `${a.nombre} (+${a.precio.toLocaleString('en-US')} COP)`, extraAttributes: `data-toggle-addon="${a.clave}"` })).join('')}
            </div>
          ` : ''}

          ${p.tipo === 'bebida' ? `
            <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">Tamaño</h3>
            <div class="flex flex-wrap gap-2 mb-3">
              ${Store.TAMANOS.map(t => `<button type="button" data-set-option="tamano" data-value="${t.nombre}" class="${chip(state.tamano === t.nombre)}">${t.nombre}</button>`).join('')}
            </div>
          ` : ''}

          <h3 class="font-poppins font-bold text-[17px] text-black mb-1.5">
            Cantidad
          </h3>

          <div class="inline-flex items-center gap-1.5 h-[42px] border-[1.5px] border-black rounded-[14px] px-1 py-0.5 select-none self-start mb-3">
            <button
              type="button"
              data-modal-qty-return="true"
              class="h-[32px] bg-[#581E19] hover:bg-[#431612] text-white text-[11.5px] font-poppins px-3 rounded-full flex items-center justify-center cursor-pointer transition-all active:scale-95"
            >
              Devolver todo
            </button>

            <button
              type="button"
              data-modal-qty-delta="-1"
              class="w-[28px] h-[32px] bg-[#EE5622] hover:bg-[#d94716] text-white text-[16px] font-poppins font-bold rounded-full flex items-center justify-center cursor-pointer transition-all active:scale-95"
            >
              -
            </button>

            <div class="h-[32px] bg-[#EE5622] text-white text-[11.5px] font-poppins font-semibold px-3 rounded-full flex items-center justify-center">
              Cantidad: ${state.quantity}
            </div>

            <button
              type="button"
              data-modal-qty-delta="1"
              class="w-[28px] h-[32px] bg-[#EE5622] hover:bg-[#d94716] text-white text-[16px] font-poppins font-bold rounded-full flex items-center justify-center cursor-pointer transition-all active:scale-95"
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
            class="w-full h-[44px] bg-white border-[1.5px] border-black rounded-full px-4 font-poppins text-[14px] text-black placeholder-[#9E9E9E] outline-none shadow-sm focus:border-[#EE5622] mb-4"
          />

          <div class="w-full bg-[#1A1A1A] text-white rounded-[24px] p-3.5 pl-5 pr-3 flex items-center justify-between shadow-xl select-none">
            <div class="flex flex-col">
              <span class="font-poppins text-[12px] text-[#A0A0A0] block leading-tight">total:</span>
              <span class="font-poppins font-bold text-[18px] text-white block leading-tight mt-0.5">
                ${totalFormatted}
              </span>
            </div>

            <button
              type="button"
              id="btn-modal-confirm-add"
              class="h-[46px] bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-bold text-[14px] px-5 rounded-full flex items-center justify-center cursor-pointer transition-all active:scale-95 shadow"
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
        <div class="absolute inset-0" data-modal-close="true"></div>

        <div class="relative w-full max-w-[340px] sm:max-w-[360px] bg-[#F7F7F7] rounded-[38px] p-7 pt-8 pb-9 shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col items-start z-10">
          <h2 class="font-poppins font-extrabold text-black text-[28px] sm:text-[30px] tracking-tight leading-none text-left">
            ¿Será domicilio?
          </h2>
          
          <div class="w-[170px] h-[5px] bg-[#EE5622] rounded-full mt-2 mb-8"></div>

          <div class="flex items-center justify-center gap-6 sm:gap-7 w-full mt-1">
            <button
              type="button"
              id="btn-delivery-yes"
              class="w-[100px] sm:w-[110px] h-[64px] bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-bold text-[22px] rounded-[22px] border-[2.5px] border-black shadow-[0_6px_16px_rgba(0,0,0,0.25)] flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
            >
              Sí
            </button>

            <button
              type="button"
              id="btn-delivery-no"
              class="w-[100px] sm:w-[110px] h-[64px] bg-[#752814] hover:bg-[#5e1f0e] text-white font-poppins font-bold text-[22px] rounded-[22px] border-[2.5px] border-black shadow-[0_6px_16px_rgba(0,0,0,0.25)] flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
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
        <div class="absolute inset-0" data-modal-close="true"></div>

        <div class="relative w-full max-w-[360px] sm:max-w-[400px] bg-[#F7F7F7] rounded-[38px] p-7 pt-8 pb-9 shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col items-start z-10">
          <h2 class="font-poppins font-extrabold text-black text-[26px] sm:text-[28px] tracking-tight leading-none text-left">
            Ingresa tu domicilio
          </h2>
          
          <div class="w-[210px] h-[5px] bg-[#EE5622] rounded-full mt-2 mb-8"></div>

          <div class="flex items-center gap-3 w-full mt-1">
            <div class="flex-1 h-[54px] bg-white rounded-[20px] border-[2.5px] border-black px-4 flex items-center shadow-sm">
              <input
                id="input-delivery-address"
                type="text"
                placeholder="Escribe"
                value="${Store.deliveryAddress && Store.deliveryAddress !== 'cr14 n2-22' ? Store.deliveryAddress : ''}"
                class="w-full bg-transparent font-poppins text-[16px] text-black placeholder:text-[#888888] placeholder:font-normal focus:outline-none text-center"
              />
            </div>

            <button
              type="button"
              id="btn-submit-delivery-address"
              class="h-[54px] px-6 sm:px-7 bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-bold text-[18px] rounded-[20px] border-[2.5px] border-black shadow-[0_6px_16px_rgba(0,0,0,0.25)] flex items-center justify-center transition-transform active:scale-95 cursor-pointer flex-shrink-0"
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
    const deliveryFee = Store.isDelivery ? 2000 : 0;
    const total = subtotal + deliveryFee;

    return `
      <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 select-none">
        <div class="absolute inset-0" data-modal-close="true"></div>

        <div class="relative w-full max-w-[360px] sm:max-w-[390px] bg-[#F7F7F7] rounded-[38px] p-6 sm:p-7 pt-7 pb-8 shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col items-start z-10 max-h-[92vh] overflow-y-auto no-scrollbar">
          
          <h2 class="font-poppins font-extrabold text-black text-[25px] sm:text-[27px] tracking-tight leading-tight text-left">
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

          <div class="w-full h-[46px] bg-white rounded-[16px] border-[2px] border-black px-4 flex items-center mb-5 shadow-sm">
            <input
              id="input-customer-name"
              type="text"
              placeholder="Ingresa tu nombre"
              value="${Store.customerName || ''}"
              class="w-full bg-transparent font-poppins text-[15px] text-black placeholder:text-[#888888] placeholder:font-normal focus:outline-none"
            />
          </div>

          <div class="w-full space-y-3 mb-2">
            ${Store.cartItems.map(item => `
              <div class="flex flex-col w-full select-none">
                <div class="flex items-center justify-between font-poppins text-[15px] sm:text-[16px] text-black font-medium leading-tight">
                  <span class="truncate pr-2">${item.title} &nbsp; <span class="font-normal text-[14px]">x${item.qty}</span></span>
                  <span class="font-normal flex-shrink-0">${(item.price * item.qty).toLocaleString('en-US')}</span>
                </div>
                <div class="h-[4.5px] w-[70%] max-w-[220px] bg-[#9CA3AF] rounded-full mt-1 mb-1"></div>

                ${item.tag && !item.tag.startsWith('x') ? `
                  <div class="font-poppins text-[13px] text-[#888888] font-medium leading-tight pl-0.5 mt-0.5">
                    ${item.tag}
                  </div>
                  <div class="h-[4px] w-[55%] max-w-[170px] bg-[#9CA3AF] rounded-full mt-1 mb-1"></div>
                ` : ''}
              </div>
            `).join('')}

            ${Store.isDelivery ? `
              <div class="flex flex-col w-full select-none pt-1">
                <div class="flex items-center justify-between font-poppins text-[15px] sm:text-[16px] text-black font-medium leading-tight">
                  <span class="truncate pr-2">Envío: &nbsp; <span class="font-normal text-[14px] text-gray-700">${Store.deliveryAddress || 'cr14 n2-22'}</span></span>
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

          <button
            type="button"
            id="btn-send-whatsapp-order"
            class="h-[52px] px-8 bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-bold text-[18px] rounded-[18px] border-[2.5px] border-black shadow-[0_6px_16px_rgba(0,0,0,0.25)] flex items-center justify-center transition-transform active:scale-95 cursor-pointer mt-1"
          >
            Enviar orden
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
      <div id="modal-new-product-overlay" class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 select-none">
        <div class="absolute inset-0" data-modal-close="true"></div>

        <div class="relative w-full max-w-[340px] sm:max-w-[360px] bg-[#EFE9E7] rounded-[36px] border-[2.5px] border-black p-6 pt-6 pb-6 shadow-[0_12px_40px_rgba(0,0,0,0.35)] flex flex-col z-10 max-h-[92vh] overflow-y-auto no-scrollbar animate-fade-in">
          
          <h2 class="font-poppins font-extrabold text-[#EE5622] text-[28px] sm:text-[30px] tracking-tight leading-none mb-4">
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
                class="w-[36px] h-[36px] bg-[#EE5622] hover:bg-[#d94716] text-white rounded-[11px] border-[2px] border-black flex items-center justify-center font-bold text-[22px] leading-none shadow-sm cursor-pointer active:scale-95 transition-transform"
                title="Agregar nueva categoría"
              >
                +
              </button>

              <button
                type="button"
                id="btn-cat-delete"
                class="w-[36px] h-[36px] bg-[#541B17] hover:bg-[#3d1310] text-white rounded-[11px] border-[2px] border-black flex items-center justify-center font-bold text-[22px] leading-none shadow-sm cursor-pointer active:scale-95 transition-transform"
                title="Eliminar categoría actual"
              >
                -
              </button>

              <button
                type="button"
                id="btn-cat-edit"
                class="w-[36px] h-[36px] bg-[#E87A54] hover:bg-[#d46742] text-white rounded-[11px] border-[2px] border-black flex items-center justify-center shadow-sm cursor-pointer active:scale-95 transition-transform"
                title="Renombrar categoría actual"
              >
                ${Icons.pencil("w-4 h-4 text-white")}
              </button>
            </div>

            <div class="relative w-full">
              <div
                id="btn-toggle-cat-dropdown"
                class="w-full h-[48px] bg-white border-[2px] border-black rounded-full p-1.5 flex items-center justify-between shadow-sm cursor-pointer select-none"
              >
                <div class="bg-[#541B17] text-white font-poppins font-bold text-[14.5px] px-5 py-1.5 rounded-full flex items-center shadow-sm">
                  ${currentCategory}
                </div>

                <div class="w-[30px] h-[30px] bg-[#541B17] text-white rounded-full flex items-center justify-center mr-0.5">
                  ${Icons.triangleDown("w-3 h-3 text-white fill-white")}
                </div>
              </div>

              ${f.showCategoryDropdown ? `
                <div class="absolute top-[54px] left-0 right-0 bg-white border-[2px] border-black rounded-[20px] p-2 shadow-2xl z-30 space-y-1 animate-fade-in">
                  ${Store.categories.map(cat => `
                    <div
                      data-select-new-cat="${cat}"
                      class="px-4 py-2 rounded-[14px] font-poppins font-bold text-[13.5px] cursor-pointer flex items-center justify-between transition-colors ${
                        cat.toLowerCase() === currentCategory.toLowerCase()
                          ? 'bg-[#541B17] text-white'
                          : 'text-black hover:bg-[#FCE5DC]'
                      }"
                    >
                      <span>${cat}</span>
                      ${cat.toLowerCase() === currentCategory.toLowerCase() ? Icons.check('w-4 h-4') : ''}
                    </div>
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
              <div
                id="btn-select-prod-icon"
                class="w-[84px] h-[84px] bg-[#FCE5DC] border-[2px] border-black rounded-[22px] flex flex-col items-center justify-center cursor-pointer shadow-sm relative group active:scale-95 transition-all flex-shrink-0 overflow-hidden"
                title="Cambiar imagen o ícono"
              >
                ${f.image && f.image !== './assets/img_arepa_queso.jpg' ? `
                  <img src="${f.image}" alt="Icono" class="w-10 h-10 object-cover rounded-full border border-black/20" />
                ` : `
                  ${Icons.foodOutline("w-8 h-8 text-[#541B17]")}
                `}
                <span class="font-poppins font-bold text-[12px] text-black leading-none mt-1">
                  ${f.iconLabel || 'Icono'}
                </span>
              </div>

              <div class="flex-1 flex flex-col space-y-2">
                <input
                  id="input-new-prod-name"
                  type="text"
                  placeholder="Ingrese nombre"
                  value="${f.name || ''}"
                  class="w-full h-[38px] bg-white border-[2px] border-black rounded-full px-4 font-poppins text-[13px] text-black placeholder:text-[#9E9E9E] placeholder:font-normal focus:outline-none shadow-sm"
                />

                <input
                  id="input-new-prod-price"
                  type="text"
                  placeholder="0000-COP"
                  value="${f.price || ''}"
                  class="w-full h-[38px] bg-white border-[2px] border-black rounded-full px-4 font-poppins text-[13px] text-black placeholder:text-[#9E9E9E] placeholder:font-normal focus:outline-none shadow-sm"
                />
              </div>
            </div>

            ${f.showIconPicker ? `
              <div class="w-full bg-white border-[2px] border-black rounded-[20px] p-3 mt-2 shadow-xl z-20 space-y-2 animate-fade-in">
                <p class="font-poppins font-bold text-xs text-black mb-1">Selecciona una imagen:</p>
                <div class="grid grid-cols-4 gap-2">
                  <div data-pick-icon="./assets/img_arepa_queso.jpg" data-icon-label="Arepa" class="cursor-pointer p-1 rounded-[10px] border hover:border-black flex flex-col items-center">
                    <img src="./assets/img_arepa_queso.jpg" alt="Ícono arepa" class="w-9 h-9 object-cover rounded-[8px]" />
                    <span class="text-[10px] font-poppins mt-0.5">Arepa</span>
                  </div>
                  <div data-pick-icon="./assets/img_cafe.jpg" data-icon-label="Café" class="cursor-pointer p-1 rounded-[10px] border hover:border-black flex flex-col items-center">
                    <img src="./assets/img_cafe.jpg" alt="Ícono café" class="w-9 h-9 object-cover rounded-[8px]" />
                    <span class="text-[10px] font-poppins mt-0.5">Café</span>
                  </div>
                  <div data-pick-icon="./assets/img_empanada.jpg" data-icon-label="Empanada" class="cursor-pointer p-1 rounded-[10px] border hover:border-black flex flex-col items-center">
                    <img src="./assets/img_empanada.jpg" alt="Ícono empanada" class="w-9 h-9 object-cover rounded-[8px]" />
                    <span class="text-[10px] font-poppins mt-0.5">Empanada</span>
                  </div>
                  <div data-pick-icon="./assets/img_bebida.jpg" data-icon-label="Bebida" class="cursor-pointer p-1 rounded-[10px] border hover:border-black flex flex-col items-center">
                    <img src="./assets/img_bebida.jpg" alt="Ícono bebida" class="w-9 h-9 object-cover rounded-[8px]" />
                    <span class="text-[10px] font-poppins mt-0.5">Bebida</span>
                  </div>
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
              class="h-[36px] px-4 bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-bold text-[13px] rounded-full border-[2px] border-black shadow-sm flex items-center justify-center cursor-pointer active:scale-95 transition-transform self-start"
            >
              + Agregar Adicional
            </button>

            ${(f.addons && f.addons.length > 0) ? `
              <div class="flex flex-wrap gap-1.5 mt-2.5">
                ${f.addons.map((add, idx) => `
                  <span class="inline-flex items-center gap-1.5 bg-[#FCE5DC] border-[1.5px] border-black rounded-full px-3 py-0.5 font-poppins text-xs font-semibold text-black">
                    ${add}
                    <button type="button" data-remove-addon-idx="${idx}" class="text-[#541B17] font-bold hover:text-red-600 cursor-pointer">×</button>
                  </span>
                `).join('')}
              </div>
            ` : ''}

            <label class="flex items-center gap-2.5 cursor-pointer mt-3 select-none">
              <input
                type="checkbox"
                id="chk-new-prod-dropdown"
                ${f.includeDropdown ? 'checked' : ''}
                class="w-4 h-4 rounded-[4px] border-[1.5px] border-black accent-[#EE5622] cursor-pointer"
              />
              <span class="font-poppins font-semibold text-[13.5px] text-black leading-tight">
                Incluir menú desplegable (ej. Tamaños)
              </span>
            </label>
          </div>

          <button
            type="button"
            id="btn-save-new-product"
            class="w-full h-[52px] bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-extrabold text-[18px] rounded-full border-[2.5px] border-black shadow-[0_4px_14px_rgba(0,0,0,0.2)] flex items-center justify-center cursor-pointer active:scale-98 transition-transform mt-3"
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
  // Filtrar productos según el término de búsqueda actual
  const filteredProducts = Store.searchQuery
    ? Store.products.filter(p => p.title.toLowerCase().includes(Store.searchQuery.toLowerCase()))
    : Store.products;

  // Componente de Tarjeta de Producto
  const renderProductCard = (p) => `
    <div
      data-product-id="${p.id}"
      class="product-card w-full bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-2.5 flex flex-col justify-between shadow-brutal-sm cursor-pointer select-none card-press hover:bg-[#FFE7DF] transition-all"
    >
      <div class="w-full h-[105px] sm:h-[120px] bg-white rounded-[16px] overflow-hidden flex-shrink-0 border border-black/10">
        <img
          src="${p.image}"
          alt="${esc(p.title)}"
          class="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div class="px-1 pt-2.5 pb-1">
        <h3 class="font-poppins font-bold text-black text-[14.5px] leading-tight truncate">
          ${p.title}
        </h3>
        <span class="font-poppins text-[#EE5622] text-[13.5px] font-bold block mt-1 leading-none">
          ${p.priceStr}
        </span>
      </div>
    </div>
  `;

  return `
    <div class="w-full min-h-screen bg-[#F2EDEC] flex flex-col select-none pb-32">
      
      <header class="w-full max-w-2xl mx-auto px-4 pt-5 pb-3 flex items-center gap-3">
        <div class="flex-1 h-[54px] bg-[#EFECE8] rounded-full border border-[#E2DDD7] px-4 flex items-center shadow-sm">
          <span class="mr-3 flex-shrink-0 cursor-pointer">
            ${Icons.searchOrange("w-7 h-7")}
          </span>
          <input
            id="home-search-input"
            type="text"
            placeholder="Buscar"
            value="${esc(Store.searchQuery)}"
            class="w-full bg-transparent font-bagel text-[20px] text-black placeholder-[#D6CCC2] focus:outline-none tracking-wide pt-0.5"
          />
        </div>

        <button
          type="button"
          id="btn-go-admin"
          class="w-[54px] h-[54px] rounded-[18px] border-[2.5px] border-black bg-[#F5F2F0] flex items-center justify-center shadow-sm transition-transform active:scale-90 cursor-pointer flex-shrink-0 overflow-hidden relative"
          title="Acceso Administración"
        >
          <img
            src="./assets/ic_perfil1.png"
            alt="Admin"
            class="w-full h-full object-cover scale-[1.38] pointer-events-none"
          />
        </button>
      </header>

      <section class="w-full max-w-2xl mx-auto px-4 my-2.5 overflow-x-auto no-scrollbar">
        <div class="flex items-center gap-5 sm:gap-6 py-1">
          ${(Store.categories || ['Arepas', 'Bebidas', 'Fritos']).map(cat => `
            <div
              data-select-category="${cat}"
              class="flex flex-col items-center justify-center cursor-pointer select-none group flex-shrink-0 w-[74px]"
            >
              <div class="w-[58px] h-[58px] bg-[#EE5622] rounded-[20px] border-[2.5px] border-black shadow-sm flex items-center justify-center overflow-hidden transition-all duration-150 group-hover:scale-105 group-active:scale-90">
                ${CATEGORY_IMAGES[cat] ? `<img src="${CATEGORY_IMAGES[cat]}" alt="${esc(cat)}" class="w-full h-full object-cover rounded-[17px]">` : Icons.getCategoryIcon(cat, "w-[32px] h-[32px]")}
              </div>
              <span class="font-poppins text-[15px] font-medium text-black mt-2 text-center capitalize truncate max-w-[78px] tracking-tight">
                ${cat}
              </span>
            </div>
          `).join('')}
        </div>
      </section>

      <main class="w-full max-w-2xl mx-auto px-4 space-y-6 mt-3">
        ${(Store.categories || ['Arepas', 'Bebidas', 'Fritos']).map(cat => {
          const items = filteredProducts.filter(p => (p.category || '').toLowerCase() === cat.toLowerCase());
          if (items.length === 0) return '';
          return `
            <div>
              <h2 class="font-bagel text-black text-[24px] tracking-wide mb-3 capitalize">
                ${cat}
              </h2>
              <div class="grid grid-cols-2 gap-3.5 sm:gap-5">
                ${items.map(renderProductCard).join('')}
              </div>
            </div>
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
  const categoryProducts = Store.products.filter(p => (p.category || '').toLowerCase() === currentCategory.toLowerCase());

  // Agrupación de productos por subcategoría si existe
  const subcategories = [...new Set(categoryProducts.map(p => p.subcategory || 'General'))];

  // Componente de Tarjeta de Producto
  const renderProductCard = (p) => `
    <div
      data-product-id="${p.id}"
      class="product-card w-full bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-2.5 flex flex-col justify-between shadow-brutal-sm cursor-pointer select-none card-press hover:bg-[#FFE7DF] transition-all"
    >
      <div class="w-full h-[105px] sm:h-[120px] bg-white rounded-[16px] overflow-hidden flex-shrink-0 border border-black/10">
        <img
          src="${p.image}"
          alt="${esc(p.title)}"
          class="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div class="px-1 pt-2.5 pb-1">
        <h3 class="font-poppins font-bold text-black text-[14.5px] leading-tight truncate">
          ${p.title}
        </h3>
        <span class="font-poppins text-[#EE5622] text-[13.5px] font-bold block mt-1 leading-none">
          ${p.priceStr}
        </span>
      </div>
    </div>
  `;

  return `
    <div class="w-full min-h-screen bg-[#F2EDEC] flex flex-col select-none pb-32">
      
      <header class="w-full bg-[#EE5622] px-4 pt-4 pb-4 flex items-center shadow-md z-20">
        <button
          type="button"
          data-action="back-to-home"
          class="w-[36px] h-[36px] rounded-full bg-black flex items-center justify-center text-white active:scale-90 transition-transform cursor-pointer shadow-sm mr-3"
          aria-label="Volver al inicio"
          title="Volver"
        >
          ${Icons.arrowLeft("w-5 h-5", 3)}
        </button>

        <h1 class="font-bagel text-white text-[28px] tracking-wide leading-none pt-0.5 capitalize">
          ${currentCategory}
        </h1>
      </header>

      <section class="w-full max-w-2xl mx-auto px-4 my-3 overflow-x-auto no-scrollbar">
        <div class="flex items-center gap-5 sm:gap-6 py-1">
          ${(Store.categories || ['Arepas', 'Bebidas', 'Fritos']).map(cat => {
            const isSelected = currentCategory.toLowerCase() === cat.toLowerCase();
            const borderClass = isSelected
              ? 'border-[2.5px] border-black shadow-brutal-sm scale-105'
              : 'border-[2.5px] border-black opacity-85 group-hover:opacity-100 group-hover:shadow-brutal-sm group-hover:scale-105';

            return `
              <div
                data-select-category="${cat}"
                class="flex flex-col items-center justify-center cursor-pointer select-none group flex-shrink-0 w-[74px]"
              >
                <div class="w-[58px] h-[58px] bg-[#EE5622] rounded-[20px] ${borderClass} flex items-center justify-center transition-all duration-150 active:scale-95">
                  ${CATEGORY_IMAGES[cat] ? `<img src="${CATEGORY_IMAGES[cat]}" alt="${esc(cat)}" class="w-full h-full object-cover rounded-[17px]">` : Icons.getCategoryIcon(cat, "w-[32px] h-[32px]")}
                </div>
                <span class="font-poppins text-[15px] ${isSelected ? 'font-bold' : 'font-medium'} text-black mt-2 text-center capitalize truncate max-w-[78px] tracking-tight">
                  ${cat}
                </span>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <main class="w-full max-w-2xl mx-auto px-4 space-y-6 mt-1">
        ${subcategories.map(subcat => {
          const prods = categoryProducts.filter(p => (p.subcategory || 'General') === subcat);
          if (prods.length === 0) return '';
          return `
            <div>
              <h2 class="font-poppins text-black text-[22px] font-medium mb-3 capitalize">
                ${subcat}
              </h2>
              <div class="grid grid-cols-2 gap-3.5 sm:gap-5">
                ${prods.map(renderProductCard).join('')}
              </div>
            </div>
          `;
        }).join('')}

        ${categoryProducts.length === 0 ? `
          <div class="text-center py-20">
            <span class="font-bagel text-black text-[22px] block">
              No hay productos en esta categoría
            </span>
          </div>
        ` : ''}
      </main>

    </div>
  `;
}


// ===== screens/cart.js =====


// Pantalla del carrito de compras
function renderCart() {
  const totalAmount = Store.cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const formattedTotal = totalAmount.toLocaleString('en-US');

  return `
    <div class="w-full min-h-screen bg-[#F2EDEC] flex flex-col justify-between select-none">
      
      <header class="w-full bg-[#EE5622] px-4 pt-4 pb-4 flex items-center shadow-md z-20">
        <button
          type="button"
          data-action="back-to-home"
          class="w-[36px] h-[36px] rounded-full bg-black flex items-center justify-center text-white active:scale-90 transition-transform cursor-pointer shadow-sm mr-3"
          aria-label="Volver al inicio"
          title="Volver"
        >
          ${Icons.arrowLeft("w-5 h-5", 3)}
        </button>

        <h1 class="font-bagel text-white text-[28px] tracking-wide leading-none pt-0.5">
          Carrito
        </h1>
      </header>

      <main class="flex-1 w-full max-w-md mx-auto px-4 py-4 space-y-3.5 overflow-y-auto">
        ${Store.cartItems.map(item => `
          <div
            data-cart-item-id="${item.id}"
            class="w-full bg-[#FCFBF9] rounded-[24px] border-[2px] border-black p-3.5 shadow-brutal-sm flex flex-col gap-2.5 select-none"
          >
            <div class="flex items-center gap-3.5">
              <div class="w-[74px] h-[74px] rounded-[20px] overflow-hidden bg-white border border-black/10 flex-shrink-0 shadow-inner">
                <img
                  src="${item.image}"
                  alt="${item.title}"
                  class="w-full h-full object-cover"
                />
              </div>

              <div class="flex flex-col flex-1">
                <h3 class="font-poppins font-bold text-black text-[16px] leading-tight truncate">
                  ${item.title}
                </h3>
                <span class="font-poppins text-[#EE5622] text-[13px] font-bold mt-1 leading-none">
                  ${item.priceStr}
                </span>
              </div>
            </div>

            <div class="flex items-center gap-2 px-0.5">
              ${item.tag ? `
                <span class="inline-flex items-center justify-center h-[22px] bg-[#D8491D] text-white text-[11.5px] font-poppins font-bold px-3 rounded-full flex-shrink-0">
                  ${item.tag}
                </span>
              ` : ''}
              <span class="font-poppins text-[13px] text-[#8E8E8E] leading-none truncate">
                ${item.details || 'Sin detalles del usuario'}
              </span>
            </div>

            <div class="flex justify-end pt-0.5">
              <div class="inline-flex items-center gap-1.5 h-[40px] bg-[#EFECE8] border border-black/25 rounded-full px-2 py-1 select-none">
                <button
                  type="button"
                  data-cart-remove="${item.id}"
                  class="h-[30px] bg-[#581E19] text-white text-[12px] font-poppins font-medium px-3.5 rounded-full hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                >
                  Devolver todo
                </button>

                <button
                  type="button"
                  data-cart-qty-dec="${item.id}"
                  class="w-[26px] h-[26px] bg-[#E85D36] text-white rounded-full flex items-center justify-center font-bold text-[15px] hover:brightness-105 active:scale-90 transition-all cursor-pointer"
                  aria-label="Disminuir cantidad"
                >
                  -
                </button>

                <div class="h-[28px] bg-[#E85D36] text-white text-[12px] font-poppins font-medium px-3 rounded-full flex items-center justify-center">
                  <span>Cantidad: ${item.qty}</span>
                </div>

                <button
                  type="button"
                  data-cart-qty-inc="${item.id}"
                  class="w-[26px] h-[26px] bg-[#E85D36] text-white rounded-full flex items-center justify-center font-bold text-[15px] hover:brightness-105 active:scale-90 transition-all cursor-pointer"
                  aria-label="Aumentar cantidad"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        `).join('')}

        ${Store.cartItems.length === 0 ? `
          <div class="text-center py-20">
            <span class="font-bagel text-black text-[22px] block">
              Tu carrito está vacío
            </span>
            <p class="font-poppins text-sm text-gray-500 mt-1">
              Agrega unas ricas arepas para comenzar tu pedido.
            </p>
          </div>
        ` : ''}
      </main>

      <footer class="w-full max-w-md mx-auto px-4 pb-4 pt-1 z-30">
        <div class="w-full bg-black rounded-[28px] p-4 flex flex-col gap-3.5 border-2 border-black shadow-brutal select-none">
          
          <div class="w-full flex items-center justify-between px-1">
            <div class="flex flex-col">
              <span class="font-poppins text-[13px] text-white/80 leading-tight">total:</span>
              <span class="font-poppins font-bold text-[20px] text-white leading-tight">${formattedTotal} COP</span>
            </div>

            <button
              type="button"
              id="btn-checkout-whatsapp"
              class="bg-[#82B38F] hover:bg-[#72A67F] active:scale-95 text-white rounded-[14px] px-4 py-2 flex items-center gap-2.5 transition-all shadow-sm cursor-pointer"
            >
              <div class="flex flex-col text-left">
                <span class="font-poppins text-[12px] leading-tight text-white font-medium">Pedir por</span>
                <span class="font-poppins font-bold text-[15px] leading-tight text-white">Whatsapp</span>
              </div>
              ${Icons.whatsapp("w-5 h-5 text-white")}
            </button>
          </div>

          <div class="w-full h-[62px] bg-[#EFE9E7] rounded-full p-1.5 flex items-center justify-between border-[2px] border-black select-none">
            <button
              type="button"
              data-nav="home"
              class="flex-1 h-full rounded-full flex flex-col items-center justify-center cursor-pointer text-[#666666] hover:text-black transition-colors"
              aria-label="Inicio"
            >
              ${Icons.homeHouse("w-6 h-5", "#666666")}
              <span class="font-poppins font-bold text-[10.5px] mt-0.5 leading-none text-[#666666]">HOME</span>
            </button>

            <button
              type="button"
              data-nav="cart"
              class="flex-1 h-full rounded-full bg-[#EE5622] text-white flex flex-col items-center justify-center cursor-pointer shadow-sm relative"
              aria-label="Carrito de compras"
            >
              <div class="flex items-center gap-1">
                ${Icons.cartShopping("w-6 h-5", "#FFFFFF")}
                <span class="w-[19px] h-[19px] bg-white text-black font-poppins font-bold text-[11px] rounded-full flex items-center justify-center border border-black leading-none ml-1">
                  ${Store.cartItems.reduce((acc, it) => acc + it.qty, 0)}
                </span>
              </div>
              <span class="font-poppins font-bold text-[10.5px] mt-0.5 leading-none text-white">CARRITO</span>
            </button>
          </div>

        </div>
      </footer>

    </div>
  `;
}


// ===== screens/adminAuth.js =====


// Pantalla de autenticación administrativa
function renderAdminAuth() {
  const content = `
    <div class="flex flex-col items-center select-none">
      
      <div class="w-[300px] sm:w-[320px] lg:w-[520px] bg-[#F3DDD5] rounded-[38px] lg:rounded-[56px] border-[3.5px] lg:border-[5px] border-black p-6 sm:p-7 lg:p-12 shadow-brutal flex flex-col items-center">
        
        <div class="w-[96px] h-[96px] lg:w-[130px] lg:h-[130px] flex items-center justify-center mb-6">
          <img
            src="./assets/ic_perfil1.png"
            alt="Perfil Admin"
            class="w-[96px] h-[96px] lg:w-[130px] lg:h-[130px] object-contain pointer-events-none drop-shadow-sm"
          />
        </div>

        <div class="w-full h-[48px] lg:h-[60px] bg-white rounded-full border-[2.5px] border-black px-4 flex items-center shadow-sm">
          <input
            id="admin-auth-password"
            type="password"
            placeholder="contraseña"
            class="w-full bg-transparent font-poppins text-center text-[15px] lg:text-[18px] text-black placeholder:text-[#888888] focus:outline-none"
          />
        </div>

      </div>

      <button
        type="button"
        id="btn-admin-auth-submit"
        class="w-[180px] h-[52px] lg:w-[260px] lg:h-[64px] bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-bold text-[18px] lg:text-[24px] rounded-[18px] border-[2.5px] border-black shadow-brutal flex items-center justify-center transition-transform active:scale-95 cursor-pointer mt-5"
      >
        Ingresar
      </button>

      <p id="admin-auth-error" class="hidden font-poppins text-xs text-white bg-black/70 px-3 py-1 rounded-full font-bold mt-3 text-center">
        Contraseña incorrecta
      </p>

    </div>
  `;

  return `
    <div class="w-full min-h-screen flex flex-col bg-black fondo-retro-lg select-none">
      
      <header class="w-full bg-black px-4 pt-5 pb-3.5 flex items-center z-20 lg:w-auto lg:mx-3 lg:mt-3 lg:rounded-full lg:px-6 lg:py-3 lg:shadow-xl">
        <button
          type="button"
          data-action="back-to-home"
          class="w-[36px] h-[36px] lg:w-[64px] lg:h-[64px] lg:mr-6 lg:[&>svg]:w-11 lg:[&>svg]:h-11 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors mr-2 cursor-pointer active:scale-90"
          aria-label="Volver al inicio"
          title="Volver"
        >
          ${Icons.arrowLeft("w-6 h-6", 2.5)}
        </button>

        <h1 class="font-bagel text-white text-[26px] sm:text-[28px] tracking-wide leading-none pt-0.5 lg:text-[44px]">
          Ingresa contraseña
        </h1>
      </header>

      ${retroPatternBg(content, "flex-1 overflow-hidden", "items-center justify-center px-4 py-8")}

    </div>
  `;
}


// ===== screens/adminProfiles.js =====


// Pantalla de selección de perfiles administrativos
function renderAdminProfiles() {
  const profiles = [
    {
      id: 'admin_dashboard',
      title: 'Admin',
      image: './assets/ic_perfil1.png'
    },
    {
      id: 'kitchen',
      title: 'Cocina',
      image: './assets/ic_perfil_cocina.png'
    },
    {
      id: 'sales',
      title: 'Ventas',
      image: './assets/ic_perfil_ventas.png'
    }
  ];

  const cardsHtml = `
    <div class="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-7 lg:gap-14 w-full max-w-4xl lg:max-w-6xl mx-auto my-auto py-4">
      ${profiles.map(p => `
        <div
          data-select-profile="${p.id}"
          class="w-[201px] h-[182px] lg:w-[330px] lg:h-[300px] bg-[#F3DDD5] rounded-[41px] lg:rounded-[56px] border-[2.5px] lg:border-[5px] border-black flex flex-col items-center justify-center shadow-xl cursor-pointer card-press hover:bg-[#FFE7DF] hover:scale-105 transition-all select-none"
        >
          <div class="w-[72px] h-[72px] lg:w-[120px] lg:h-[120px] flex items-center justify-center flex-shrink-0">
            <img
              src="${p.image}"
              alt="${p.title}"
              class="w-full h-full object-contain pointer-events-none"
            />
          </div>

          <span class="font-bagel text-black text-[22px] lg:text-[34px] mt-3.5 lg:mt-6 leading-tight text-center">
            ${p.title}
          </span>
        </div>
      `).join('')}
    </div>
  `;

  return `
    <div class="w-full min-h-screen flex flex-col bg-black fondo-retro-lg select-none">
      
      <header class="w-full bg-black px-4 py-4 flex items-center z-20 lg:w-auto lg:mx-3 lg:mt-3 lg:rounded-full lg:px-6 lg:py-3 lg:shadow-xl">
        <button
          type="button"
          data-action="back-to-home"
          class="w-[36px] h-[36px] lg:w-[64px] lg:h-[64px] lg:mr-6 lg:[&>svg]:w-11 lg:[&>svg]:h-11 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors mr-2 cursor-pointer active:scale-90"
          aria-label="Volver al inicio"
          title="Volver"
        >
          ${Icons.arrowLeft("w-6 h-6", 2.5)}
        </button>

        <h1 class="font-bagel text-white text-[24px] tracking-wide leading-none lg:text-[44px]">
          Selecciona tu perfil
        </h1>
      </header>

      ${retroPatternBg(cardsHtml, "flex-1 overflow-y-auto", "items-center justify-center px-4 py-8")}

    </div>
  `;
}


// ===== screens/adminDashboard.js =====


// Panel principal de administración
function renderAdminDashboard() {
  const contentHtml = `
    <div class="w-full max-w-[320px] lg:max-w-[520px] flex flex-col items-center space-y-5 lg:space-y-7 my-auto py-8">
      
      <button
        type="button"
        data-admin-dest="admin_reports"
        class="w-full h-[58px] lg:h-[78px] bg-[#581E19] hover:bg-[#451612] text-white font-bagel text-[20px] lg:text-[30px] tracking-wide rounded-full border-[2.5px] border-black shadow-xl flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
      >
        Ver reporte
      </button>

      <button
        type="button"
        data-admin-dest="admin_inventory"
        class="w-full h-[58px] lg:h-[78px] bg-[#581E19] hover:bg-[#451612] text-white font-bagel text-[20px] lg:text-[30px] tracking-wide rounded-full border-[2.5px] border-black shadow-xl flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
      >
        Modificar inventario
      </button>

      <button
        type="button"
        data-admin-dest="admin_roles"
        class="w-full h-[58px] lg:h-[78px] bg-[#581E19] hover:bg-[#451612] text-white font-bagel text-[20px] lg:text-[30px] tracking-wide rounded-full border-[2.5px] border-black shadow-xl flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
      >
        Administrar roles
      </button>

    </div>
  `;

  return `
    <div class="w-full min-h-screen flex flex-col bg-black fondo-retro-lg select-none">
      
      <header class="w-full bg-black px-4 py-4 flex items-center z-20 lg:w-auto lg:mx-3 lg:mt-3 lg:rounded-full lg:px-6 lg:py-3 lg:shadow-xl">
        <button
          type="button"
          data-action="back-to-profiles"
          class="w-[36px] h-[36px] lg:w-[64px] lg:h-[64px] lg:mr-6 lg:[&>svg]:w-11 lg:[&>svg]:h-11 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors mr-2 cursor-pointer active:scale-90"
          aria-label="Volver a perfiles"
          title="Volver"
        >
          ${Icons.arrowLeft("w-6 h-6", 2.5)}
        </button>

        <h1 class="font-bagel text-white text-[24px] tracking-wide leading-none lg:text-[44px]">
          Panel de Administrador
        </h1>
      </header>

      ${retroPatternBg(contentHtml, "flex-1 overflow-hidden", "items-center justify-center px-4")}

    </div>
  `;
}


// ===== screens/adminInventory.js =====



// Pantalla de inventario de administrador

// Estado local para alternar modo de eliminación
let isDeleteMode = false;

function setInventoryDeleteMode(val) {
  isDeleteMode = val;
}

function getInventoryDeleteMode() {
  return isDeleteMode;
}

function renderAdminInventory() {
  // Agrupación dinámica de productos por categoría
  const categories = Store.categories && Store.categories.length > 0 
    ? Store.categories 
    : ['Arepas', 'Bebidas', 'Fritos'];
    
  const sections = categories.map(cat => ({
    category: cat,
    items: Store.products.filter(p => (p.category || '').toLowerCase() === cat.toLowerCase())
  }));

  const contentHtml = `
    <div class="w-full max-w-5xl lg:max-w-none mx-auto flex flex-col">
      
      <div class="flex items-center justify-between gap-3 w-full mb-4">
        <div class="flex-1 lg:flex-none lg:w-[460px] h-[52px] lg:h-[64px] bg-black rounded-full border-[2px] border-black px-6 flex items-center shadow-lg">
          <span class="font-bagel text-white text-[22px] lg:text-[30px] tracking-wide leading-none pt-0.5">
            Productos
          </span>
        </div>

        <button
          type="button"
          id="btn-inventory-toggle-delete"
          class="w-[52px] h-[52px] lg:w-[64px] lg:h-[64px] bg-[#581E19] hover:bg-[#451612] text-white rounded-[18px] border-[2.5px] border-black flex items-center justify-center shadow-md cursor-pointer transition-all active:scale-90 flex-shrink-0 ${
            isDeleteMode ? 'ring-4 ring-[#EE5622] scale-105' : ''
          }"
          title="${isDeleteMode ? 'Desactivar modo eliminar' : 'Activar modo eliminar'}"
        >
          <span class="text-[28px] font-bold font-poppins leading-none mb-1">-</span>
        </button>

        <button
          type="button"
          id="btn-inventory-new-product"
          class="w-[52px] h-[52px] lg:w-[64px] lg:h-[64px] bg-[#EE5622] hover:bg-[#d94716] text-white rounded-[18px] border-[2.5px] border-black flex items-center justify-center shadow-md cursor-pointer transition-transform active:scale-90 flex-shrink-0"
          title="Nuevo Producto"
        >
          <span class="text-[26px] font-bold font-poppins leading-none mb-0.5">+</span>
        </button>
      </div>

      <p class="inline-block bg-black text-white font-poppins font-medium text-[13px] rounded-full px-4 py-2 mb-4">
        Usa − y + para actualizar las existencias. En rojo: stock crítico (${STOCK_CRITICO} unidades o menos).
      </p>

      <div class="space-y-6 mt-1 pb-16">
        ${sections.map(sec => `
          <div class="flex flex-col">
            <h2 class="font-bagel text-white text-[24px] lg:text-[30px] tracking-wide mb-3 leading-none">
              ${sec.category}
            </h2>

            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-5 justify-items-center">
              ${sec.items.map(prod => `
                <div
                  data-inventory-prod-id="${prod.id}"
                  class="w-full max-w-[200px] lg:max-w-[240px] bg-[#EFE9E7] rounded-[18px] border-[2.5px] border-black overflow-hidden shadow-md relative flex flex-col select-none"
                >
                  <div class="w-full h-[100px] lg:h-[130px] bg-white border-b border-black/10 overflow-hidden flex-shrink-0">
                    <img
                      src="${prod.image}"
                      alt="${esc(prod.title)}"
                      class="w-full h-full object-cover"
                    />
                  </div>

                  <div class="p-2.5 flex flex-col justify-between flex-1 relative">
                    <h3 class="text-[14px] lg:text-[16px] font-bold font-poppins text-black truncate leading-snug">
                      ${prod.title}
                    </h3>
                    <p class="text-[12.5px] lg:text-[14px] font-bold font-poppins text-[#EE5622] mt-0.5 leading-none">
                      ${prod.priceStr}
                    </p>
                    <div class="mt-2 self-start inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-white px-1 py-0.5 ${(prod.stock ?? 0) <= STOCK_CRITICO ? 'bg-[#DC2626]' : 'bg-black'}" title="${(prod.stock ?? 0) <= STOCK_CRITICO ? 'Stock crítico' : 'Existencias'}">
                      <button type="button" data-stock-id="${prod.id}" data-stock-delta="-1" class="w-[22px] h-[22px] rounded-full bg-[#EE5622] border border-white text-white text-[13px] font-bold leading-none flex items-center justify-center active:scale-90">−</button>
                      <span class="font-poppins font-semibold text-white text-[11.5px] whitespace-nowrap">Stock: ${prod.stock ?? 0}</span>
                      <button type="button" data-stock-id="${prod.id}" data-stock-delta="1" class="w-[22px] h-[22px] rounded-full bg-[#EE5622] border border-white text-white text-[13px] font-bold leading-none flex items-center justify-center active:scale-90">+</button>
                    </div>

                    ${isDeleteMode ? `
                      <button
                        type="button"
                        data-delete-product-id="${prod.id}"
                        class="absolute bottom-2 right-2 w-[30px] h-[26px] bg-[#581E19] hover:bg-[#431612] text-white rounded-[8px] border-[1.5px] border-black flex items-center justify-center cursor-pointer transition-transform active:scale-90 shadow-sm z-10"
                        title="Eliminar producto"
                      >
                        <span class="text-[18px] font-bold font-poppins leading-none mb-0.5">-</span>
                      </button>
                    ` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>

    </div>
  `;

  return `
    <div class="w-full min-h-screen flex flex-col bg-black fondo-retro-lg select-none">
      
      <header class="w-full bg-black px-4 pt-6 pb-3.5 flex items-center z-20 lg:w-auto lg:mx-3 lg:mt-3 lg:rounded-full lg:px-6 lg:py-3 lg:shadow-xl">
        <button
          type="button"
          data-action="back-to-dashboard"
          class="w-[36px] h-[36px] lg:w-[64px] lg:h-[64px] lg:mr-6 lg:[&>svg]:w-11 lg:[&>svg]:h-11 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors mr-2 cursor-pointer active:scale-90"
          aria-label="Volver al panel"
        >
          ${Icons.arrowLeft("w-6 h-6", 2.5)}
        </button>

        <h1 class="font-bagel text-white text-[26px] tracking-wide leading-none lg:text-[44px]">
          Inventario
        </h1>
      </header>

      ${retroPatternBg(contentHtml, "flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-5", "items-stretch justify-start")}

    </div>
  `;
}


// ===== screens/sales.js =====



// Pantalla de ventas y caja
function renderSales() {
  const contentHtml = `
    <div class="w-full max-w-5xl lg:max-w-none mx-auto px-6 mb-5 flex justify-start">
      <div class="w-full max-w-[340px] lg:max-w-[460px] bg-black rounded-[28px] lg:rounded-full lg:px-8 border-[2px] border-black px-6 py-3.5 shadow-xl flex flex-col justify-center">
        <h2 class="font-bagel text-white text-[22px] lg:text-[30px] leading-tight">
          Pedidos
        </h2>
        <p class="font-poppins text-[#EE5622] text-[13px] lg:text-[15px] font-medium leading-tight mt-0.5">
          Recuerda verificar bien los pedidos
        </p>
      </div>
    </div>

    <div class="w-full max-w-5xl lg:max-w-none mx-auto">
      <div class="w-full flex flex-nowrap sm:flex-wrap items-start justify-start gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible px-6 py-2 snap-x snap-mandatory no-scrollbar">
        ${Store.salesOrders.map(order => `
          <div
            data-sales-order-id="${order.id}"
            class="w-[290px] min-h-[380px] lg:w-[360px] lg:min-h-[440px] bg-[#EFE9E7] rounded-[28px] border-[2.5px] border-black p-4 shadow-[0_8px_20px_rgba(0,0,0,0.35)] flex flex-col select-none flex-shrink-0 snap-start"
          >
            <div class="flex items-center space-x-3.5">
              <div class="w-[110px] h-[75px] lg:w-[140px] lg:h-[96px] rounded-[14px] overflow-hidden bg-white border border-black/10 flex-shrink-0 shadow-inner">
                <img
                  src="${order.image}"
                  alt="${esc(order.title)}"
                  class="w-full h-full object-cover"
                />
              </div>

              <div class="flex-1 flex flex-col space-y-2">
                <button
                  type="button"
                  data-sales-accept="${order.id}"
                  class="w-full h-[36px] lg:h-[42px] bg-[#EE5622] hover:bg-[#d94716] text-white font-bagel text-[14px] tracking-wide rounded-[12px] border-[2px] border-black shadow-[0_3px_6px_rgba(0,0,0,0.35)] flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                >
                  Aceptar
                </button>

                <button
                  type="button"
                  data-sales-reject="${order.id}"
                  class="w-full h-[36px] lg:h-[42px] bg-[#3B1513] hover:bg-[#2d100e] text-white font-bagel text-[14px] tracking-wide rounded-[12px] border-[2px] border-black shadow-[0_3px_6px_rgba(0,0,0,0.35)] flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                >
                  Rechazar
                </button>
              </div>
            </div>

            <div class="flex flex-col mt-3.5 space-y-0.5">
              <h3 class="font-poppins font-bold text-black text-[18px] lg:text-[22px] leading-snug">
                ${esc(order.title)}
              </h3>
              <span class="font-poppins text-[15px] lg:text-[17px] text-black leading-normal pt-0.5">
                Cliente: ${esc(order.client)}
              </span>
              <span class="font-poppins text-[15px] lg:text-[17px] text-black leading-normal">
                ${order.time}
              </span>
              <span class="font-poppins text-[15px] lg:text-[17px] text-black leading-normal">
                ${order.addon}
              </span>
              <span class="font-poppins text-[15px] lg:text-[17px] text-black leading-normal">
                ${order.delivery}
              </span>
            </div>
          </div>
        `).join('')}

        ${Store.salesOrders.length === 0 ? `
          <div class="w-full text-center py-16">
            <p class="font-bagel text-white text-[20px] drop-shadow-md">
              No hay pedidos pendientes
            </p>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  return `
    <div class="w-full min-h-screen flex flex-col bg-black fondo-retro-lg select-none">
      
      <header class="w-full bg-black px-4 pt-4 pb-4 flex items-center z-20 lg:w-auto lg:mx-3 lg:mt-3 lg:rounded-full lg:px-6 lg:py-3 lg:shadow-xl">
        <button
          type="button"
          data-action="back-to-profiles"
          class="w-[36px] h-[36px] lg:w-[64px] lg:h-[64px] lg:mr-6 lg:[&>svg]:w-11 lg:[&>svg]:h-11 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors mr-2 cursor-pointer active:scale-90"
          aria-label="Volver a perfiles"
          title="Volver"
        >
          ${Icons.arrowLeft("w-6 h-6", 2.5)}
        </button>

        <h1 class="font-bagel text-white text-[24px] tracking-wide leading-none lg:text-[44px]">
          Ventas
        </h1>
      </header>

      ${retroPatternBg(contentHtml, "flex-1 overflow-y-auto", "items-stretch justify-start pt-8 pb-16")}

    </div>
  `;
}


// ===== screens/kitchen.js =====



// Pantalla de comandas de cocina
function renderKitchen() {
  const currentOrder = Store.kitchenOrders.length > 0 ? Store.kitchenOrders[0] : null;

  const contentHtml = `
    <div class="w-full max-w-4xl lg:max-w-none mx-auto flex flex-col">

      <div class="w-full px-6 mb-4 flex justify-start">
        <div class="w-fit bg-black rounded-full border-[2px] border-black px-6 py-2 lg:px-8 lg:py-3 shadow-lg">
          <span class="font-bagel text-white text-[18px] lg:text-[28px] tracking-wide leading-none">
            Pedidos
          </span>
        </div>
      </div>

      <div class="w-full">
        <div class="w-full flex flex-nowrap sm:flex-wrap items-start justify-start gap-4 overflow-x-auto sm:overflow-visible px-6 py-2 snap-x snap-mandatory no-scrollbar">
          ${Store.kitchenOrders.map((order, idx) => `
            <div
              key="${order.id}"
              class="w-[240px] h-[220px] lg:w-[300px] lg:h-[275px] bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black overflow-hidden shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col flex-shrink-0 select-none snap-start transition-all ${
                idx === 0 ? 'ring-2 ring-black/30' : 'opacity-95'
              }"
            >
              <div class="w-full h-[135px] lg:h-[175px] bg-white overflow-hidden flex-shrink-0">
                <img
                  src="${order.image}"
                  alt="${order.title}"
                  class="w-full h-full object-cover"
                />
              </div>

              <div class="px-3.5 pt-2 pb-2.5 flex flex-col justify-center flex-1">
                <h3 class="font-bagel text-black text-[18px] lg:text-[22px] truncate leading-tight">
                  ${order.title}
                </h3>
                <span class="font-poppins text-[#777777] text-[14px] lg:text-[17px] leading-tight mt-0.5 font-medium">
                  ${order.time}
                </span>
              </div>
            </div>
          `).join('')}

          ${Store.kitchenOrders.length === 0 ? `
            <div class="w-full text-center py-12">
              <p class="font-bagel text-white text-[20px] drop-shadow-md">
                No hay pedidos pendientes
              </p>
            </div>
          ` : ''}
        </div>
      </div>

      <div class="w-full px-6 flex flex-col items-center mt-7">
        
        <div class="w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[760px] h-[54px] lg:h-[76px] bg-black rounded-full border-[2px] border-black shadow-md flex items-center justify-center px-4">
          <span class="font-bagel text-white text-[18px] lg:text-[28px] tracking-wide leading-none">
            Actual:&nbsp;
          </span>
          <span class="font-bagel text-[#EE5622] text-[18px] lg:text-[28px] uppercase tracking-wide leading-none truncate">
            ${currentOrder ? currentOrder.title : 'SIN PEDIDOS'}
          </span>
        </div>

        <button
          type="button"
          id="btn-kitchen-complete"
          ${!currentOrder ? 'disabled' : ''}
          class="w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[520px] h-[54px] lg:h-[78px] mt-4 lg:mt-7 bg-[#EE5622] hover:bg-[#d94716] text-white rounded-full border-[2px] border-black shadow-[0_6px_16px_rgba(0,0,0,0.35)] flex items-center justify-center cursor-pointer transition-transform active:scale-95 ${
            !currentOrder ? 'opacity-50 cursor-not-allowed' : ''
          }"
        >
          <span class="font-bagel text-white text-[20px] lg:text-[32px] tracking-wide leading-none pt-0.5">
            Marcar Realizado
          </span>
        </button>

      </div>

    </div>
  `;

  return `
    <div class="w-full min-h-screen flex flex-col bg-black fondo-retro-lg select-none">
      
      <header class="w-full bg-black px-4 pt-4 pb-4 flex items-center z-20 lg:w-auto lg:mx-3 lg:mt-3 lg:rounded-full lg:px-6 lg:py-3 lg:shadow-xl">
        <button
          type="button"
          data-action="back-to-profiles"
          class="w-[36px] h-[36px] lg:w-[64px] lg:h-[64px] lg:mr-6 lg:[&>svg]:w-11 lg:[&>svg]:h-11 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors mr-2 cursor-pointer active:scale-90"
          aria-label="Volver a perfiles"
          title="Volver"
        >
          ${Icons.arrowLeft("w-6 h-6", 2.5)}
        </button>

        <h1 class="font-bagel text-white text-[24px] tracking-wide leading-none lg:text-[44px]">
          Cocina
        </h1>
      </header>

      ${retroPatternBg(contentHtml, "flex-1 overflow-y-auto", "items-stretch justify-start pt-7 pb-16")}

    </div>
  `;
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
  const filterOptions = ['Mes', 'Semana', 'Día', 'Año'];
  const currentStats = Store.reportsStats[Store.reportsFilter] || Store.reportsStats['Mes'];

  const contentHtml = `
    <div class="w-full max-w-4xl lg:max-w-none mx-auto px-4 sm:px-6">

      <div class="flex flex-col mb-6">
        <div class="w-fit bg-black rounded-full border-[2px] border-black px-6 py-2 lg:px-8 lg:py-3 shadow-lg mb-3.5">
          <span class="font-bagel text-white text-[20px] lg:text-[28px] tracking-wide leading-none">
            Ventas del día
          </span>
        </div>

        <div class="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 w-full lg:max-w-[820px]">
          <div class="min-h-[135px] lg:min-h-[190px] bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-4 lg:p-6 shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col justify-start select-none">
            <span class="font-bagel text-black text-[14px] lg:text-[18px] leading-tight">
              TOTAL
            </span>
            <span class="font-bagel text-black text-[18px] sm:text-[20px] lg:text-[32px] mt-1 leading-tight">
              300,000-COP
            </span>
            <span class="font-poppins text-black text-[12px] sm:text-[13px] lg:text-[16px] mt-1 font-normal leading-tight">
              67 productos vendidos
            </span>
          </div>

          <div class="min-h-[135px] lg:min-h-[190px] bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-4 lg:p-6 shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col justify-start select-none">
            <span class="font-bagel text-black text-[13px] lg:text-[18px] leading-tight">
              Producto más vendido
            </span>
            <span class="font-poppins font-bold text-black text-[13px] sm:text-[14px] lg:text-[17px] mt-1 leading-tight">
              Arepa con queso
            </span>
            <span class="font-poppins text-black text-[12px] sm:text-[13px] lg:text-[16px] mt-1 font-normal leading-tight">
              12 unidades
            </span>
          </div>
        </div>
      </div>

      <div class="flex flex-col">
        <div class="w-fit bg-black rounded-full border-[2px] border-black px-6 py-2 lg:px-8 lg:py-3 shadow-lg mb-3">
          <span class="font-bagel text-white text-[20px] lg:text-[28px] tracking-wide leading-none">
            Filtrar
          </span>
        </div>

        <div class="relative mb-3.5">
          <div
            id="btn-toggle-reports-dropdown"
            class="w-[220px] h-[44px] bg-white rounded-full border-[2px] border-black px-2 flex items-center justify-between shadow-md cursor-pointer select-none transition-transform active:scale-95"
          >
            <div class="flex-1 h-[32px] bg-[#581E19] hover:bg-[#451612] rounded-full flex items-center justify-center px-4 transition-colors">
              <span class="font-poppins font-bold text-white text-[13px] leading-none">
                ${Store.reportsFilter}
              </span>
            </div>

            <span class="text-black ml-2 mr-1 transition-transform ${isReportsDropdownOpen ? 'rotate-180' : ''}">
              ${Icons.chevronDown("w-5 h-5")}
            </span>
          </div>

          ${isReportsDropdownOpen ? `
            <div class="absolute top-[48px] left-0 w-[220px] bg-white rounded-[18px] border-[2px] border-black shadow-xl py-1 z-30 overflow-hidden">
              ${filterOptions.map(opt => `
                <button
                  type="button"
                  data-select-report-filter="${opt}"
                  class="w-full px-4 py-2 text-left font-poppins text-[13px] font-bold transition-colors cursor-pointer flex items-center justify-between ${
                    Store.reportsFilter === opt
                      ? 'bg-[#581E19] text-white'
                      : 'text-black hover:bg-black/5'
                  }"
                >
                  <span>${opt}</span>
                  ${Store.reportsFilter === opt ? Icons.check('w-3.5 h-3.5') : ''}
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div class="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 w-full lg:max-w-[820px]">
          <div class="min-h-[135px] lg:min-h-[190px] bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-4 lg:p-6 shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col justify-start select-none">
            <span class="font-bagel text-black text-[14px] lg:text-[18px] leading-tight">
              TOTAL
            </span>
            <span class="font-bagel text-black text-[18px] sm:text-[20px] lg:text-[32px] mt-1 leading-tight">
              ${currentStats.total}
            </span>
            <span class="font-poppins text-black text-[12px] sm:text-[13px] lg:text-[16px] mt-1 font-normal leading-tight">
              ${currentStats.units}
            </span>
          </div>

          <div class="min-h-[135px] lg:min-h-[190px] bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-4 lg:p-6 shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col justify-start select-none">
            <span class="font-bagel text-black text-[13px] lg:text-[18px] leading-tight">
              Producto más vendido
            </span>
            <span class="font-poppins font-bold text-black text-[13px] sm:text-[14px] lg:text-[17px] mt-1 leading-tight">
              ${currentStats.topProduct}
            </span>
            <span class="font-poppins text-black text-[12px] sm:text-[13px] lg:text-[16px] mt-1 font-normal leading-tight">
              ${currentStats.topUnits}
            </span>
          </div>
        </div>

      </div>

    </div>
  `;

  return `
    <div class="w-full min-h-screen flex flex-col bg-black fondo-retro-lg select-none">
      
      <header class="w-full bg-black px-4 pt-4 pb-4 flex items-center z-20 lg:w-auto lg:mx-3 lg:mt-3 lg:rounded-full lg:px-6 lg:py-3 lg:shadow-xl">
        <button
          type="button"
          data-action="back-to-dashboard"
          class="w-[36px] h-[36px] lg:w-[64px] lg:h-[64px] lg:mr-6 lg:[&>svg]:w-11 lg:[&>svg]:h-11 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors mr-2 cursor-pointer active:scale-90"
          aria-label="Volver al panel"
          title="Volver"
        >
          ${Icons.arrowLeft("w-6 h-6", 2.5)}
        </button>

        <h1 class="font-bagel text-white text-[24px] tracking-wide leading-none lg:text-[44px]">
          Reportes
        </h1>
      </header>

      ${retroPatternBg(contentHtml, "flex-1 overflow-y-auto", "items-stretch justify-start pt-7 pb-16")}

    </div>
  `;
}


// ===== screens/adminRoles.js =====


// Pantalla de administración de roles
function renderAdminRoles() {
  const contentHtml = `
    <div class="w-full max-w-xl lg:max-w-4xl mx-auto flex flex-col items-center px-4">

      <div class="flex items-start justify-center gap-4 sm:gap-6 lg:gap-10">
        
        <div class="flex flex-col items-center w-[150px] lg:w-[250px]">
          <div class="w-[150px] lg:w-[250px] h-[170px] lg:h-[270px] bg-[#F3DDD5] rounded-[32px] lg:rounded-[48px] border-[2.5px] lg:border-[5px] border-black shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center p-3 select-none">
            <div class="w-[72px] h-[72px] lg:w-[120px] lg:h-[120px] flex items-center justify-center flex-shrink-0">
              <img
                src="./assets/ic_perfil_ventas.png"
                alt="Ventas"
                class="w-full h-full object-contain pointer-events-none"
              />
            </div>

            <span class="font-bagel text-black text-[20px] lg:text-[32px] mt-2.5 lg:mt-4 leading-none">
              Ventas
            </span>
          </div>

          <button
            type="button"
            data-toast="Cambiar contraseña de Ventas"
            class="w-[150px] lg:w-[250px] h-[38px] lg:h-[52px] lg:mt-3 bg-[#EE5622] hover:bg-[#d94716] text-white rounded-full border-[2px] border-black shadow-md flex items-center justify-center mt-2 cursor-pointer transition-transform active:scale-95"
          >
            <span class="font-poppins font-bold text-[11.5px] lg:text-[16px] tracking-tight leading-none">
              Cambiar contraseña
            </span>
          </button>

          <button
            type="button"
            data-toast="Área de Ventas bloqueada"
            class="w-[150px] lg:w-[250px] h-[38px] lg:h-[52px] lg:mt-3 bg-[#581E19] hover:bg-[#431612] text-white rounded-full border-[2px] border-black shadow-md flex items-center justify-center mt-2 cursor-pointer transition-transform active:scale-95"
          >
            <span class="font-poppins font-bold text-[11.5px] lg:text-[16px] tracking-tight leading-none">
              Bloquear área
            </span>
          </button>
        </div>

        <div class="flex flex-col items-center w-[150px] lg:w-[250px]">
          <div class="w-[150px] lg:w-[250px] h-[170px] lg:h-[270px] bg-[#F3DDD5] rounded-[32px] lg:rounded-[48px] border-[2.5px] lg:border-[5px] border-black shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center p-3 select-none">
            <div class="w-[72px] h-[72px] lg:w-[120px] lg:h-[120px] flex items-center justify-center flex-shrink-0">
              <img
                src="./assets/ic_perfil_cocina.png"
                alt="Cocina"
                class="w-full h-full object-contain pointer-events-none"
              />
            </div>

            <span class="font-bagel text-black text-[20px] lg:text-[32px] mt-2.5 lg:mt-4 leading-none">
              Cocina
            </span>
          </div>

          <button
            type="button"
            data-toast="Cambiar contraseña de Cocina"
            class="w-[150px] lg:w-[250px] h-[38px] lg:h-[52px] lg:mt-3 bg-[#EE5622] hover:bg-[#d94716] text-white rounded-full border-[2px] border-black shadow-md flex items-center justify-center mt-2 cursor-pointer transition-transform active:scale-95"
          >
            <span class="font-poppins font-bold text-[11.5px] lg:text-[16px] tracking-tight leading-none">
              Cambiar contraseña
            </span>
          </button>

          <button
            type="button"
            data-toast="Área de Cocina bloqueada"
            class="w-[150px] lg:w-[250px] h-[38px] lg:h-[52px] lg:mt-3 bg-[#581E19] hover:bg-[#431612] text-white rounded-full border-[2px] border-black shadow-md flex items-center justify-center mt-2 cursor-pointer transition-transform active:scale-95"
          >
            <span class="font-poppins font-bold text-[11.5px] lg:text-[16px] tracking-tight leading-none">
              Bloquear área
            </span>
          </button>
        </div>

      </div>

      <div class="flex flex-col items-center w-[150px] lg:w-[250px] mt-5">
        <div class="w-[150px] lg:w-[250px] h-[170px] lg:h-[270px] bg-[#F3DDD5] rounded-[32px] lg:rounded-[48px] border-[2.5px] lg:border-[5px] border-black shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center p-3 select-none">
          <div class="w-[72px] h-[72px] lg:w-[120px] lg:h-[120px] flex items-center justify-center flex-shrink-0">
            <img
              src="./assets/ic_perfil1.png"
              alt="Admin"
              class="w-full h-full object-contain pointer-events-none"
            />
          </div>

          <span class="font-bagel text-black text-[20px] lg:text-[32px] mt-2.5 lg:mt-4 leading-none">
            Admin
          </span>
        </div>

        <button
          type="button"
          data-toast="Cambiar contraseña de Admin"
          class="w-[150px] lg:w-[250px] h-[38px] lg:h-[52px] lg:mt-3 bg-[#581E19] hover:bg-[#431612] text-white rounded-full border-[2px] border-black shadow-md flex items-center justify-center mt-2 cursor-pointer transition-transform active:scale-95"
        >
          <span class="font-poppins font-bold text-[11.5px] lg:text-[16px] tracking-tight leading-none">
            Cambiar contraseña
          </span>
        </button>
      </div>

    </div>
  `;

  return `
    <div class="w-full min-h-screen flex flex-col bg-black fondo-retro-lg select-none">
      
      <header class="w-full bg-black px-4 pt-4 pb-4 flex items-center z-20 lg:w-auto lg:mx-3 lg:mt-3 lg:rounded-full lg:px-6 lg:py-3 lg:shadow-xl">
        <button
          type="button"
          data-action="back-to-dashboard"
          class="w-[36px] h-[36px] lg:w-[64px] lg:h-[64px] lg:mr-6 lg:[&>svg]:w-11 lg:[&>svg]:h-11 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors mr-2 cursor-pointer active:scale-90"
          aria-label="Volver al panel"
          title="Volver"
        >
          ${Icons.arrowLeft("w-6 h-6", 2.5)}
        </button>

        <h1 class="font-bagel text-white text-[24px] tracking-wide leading-none lg:text-[44px]">
          Roles
        </h1>
      </header>

      ${retroPatternBg(contentHtml, "flex-1 overflow-y-auto", "items-center justify-start pt-6 pb-16")}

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
    default:
      screenHtml = renderHome();
  }

  // Barra de navegación flotante
  const isShoppingScreen = ['home', 'category'].includes(Store.currentScreen);
  const navHtml = isShoppingScreen ? floatingNav('home', Store.cartItems.length) : '';

  // Modales y ventanas emergentes
  const modalsHtml = renderModals();

  // Ensamblaje final en el DOM
  const avisos = {
    agregado: { texto: 'Producto agregado a la cola de cocina', sub: '', borde: 'border-black' },
    cancelado: { texto: 'Pedido cancelado', sub: '', borde: 'border-[#EF4444]' },
    realizado: { texto: 'Producto realizado', sub: 'Continúe con el siguiente producto en la cola', borde: 'border-black' },
  };
  const av = avisos[Store.avisoGestion];
  const avisoHtml = av ? `
    <div class="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/40 pointer-events-none">
      <div class="bg-black rounded-[28px] border-[4px] ${av.borde} px-8 py-10 max-w-[420px] text-center shadow-2xl" style="animation: fadeIn .2s ease">
        <p class="font-bagel text-[#EE5622] text-[30px] leading-tight">${av.texto}</p>
        ${av.sub ? `<p class="font-bagel text-white text-[24px] leading-tight mt-3">${av.sub}</p>` : ''}
      </div>
    </div>` : '';
  app.innerHTML = `${screenHtml}${navHtml}${modalsHtml}${avisoHtml}`;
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
      if (act === 'back-to-profiles') Store.setScreen('admin_profiles');
      if (act === 'back-to-dashboard') Store.setScreen('admin_dashboard');
      return;
    }

    // Botón de acceso administrador en el inicio
    if (e.target.closest('#btn-go-admin')) {
      Store.setScreen('admin_auth');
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

    // Botón de iniciar pedido hacia modal de domicilio
    if (e.target.closest('#btn-checkout-whatsapp')) {
      Store.setModal('delivery_question');
      return;
    }

    // Autenticación de Administrador
    if (e.target.closest('#btn-admin-auth-submit')) {
      const pwdInput = document.getElementById('admin-auth-password');
      const errorMsg = document.getElementById('admin-auth-error');
      const pwd = pwdInput ? pwdInput.value.trim() : '';
      if (pwd === Store.adminPassword) {
        if (errorMsg) errorMsg.classList.add('hidden');
        Store.setScreen('admin_profiles');
      } else if (errorMsg) {
        errorMsg.classList.remove('hidden');
      }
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

    // Pantalla de Ventas
    const salesAcceptBtn = e.target.closest('[data-sales-accept]');
    if (salesAcceptBtn) {
      const sId = salesAcceptBtn.getAttribute('data-sales-accept');
      Store.handleSalesAction(sId);
      return;
    }

    const salesRejectBtn = e.target.closest('[data-sales-reject]');
    if (salesRejectBtn) {
      const sId = salesRejectBtn.getAttribute('data-sales-reject');
      Store.handleSalesAction(sId, false);
      return;
    }

    // Pantalla de Cocina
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
      Store.ajustarStock(stockBtn.getAttribute('data-stock-id'), Number(stockBtn.getAttribute('data-stock-delta')));
      return;
    }

    if (e.target.closest('#btn-kitchen-complete')) {
      Store.markKitchenOrderDone();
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
      const prodName = Store.selectedProduct ? (Store.selectedProduct.title || Store.selectedProduct.name) : 'Producto';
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
      const addrInput = document.getElementById('input-delivery-address');
      if (addrInput) {
        Store.deliveryAddress = addrInput.value || 'Dirección no especificada';
      }
      Store.setModal('order_invoice');
      return;
    }

    // Envío del pedido final por WhatsApp
    if (e.target.closest('#btn-send-whatsapp-order')) {
      const nameInput = document.getElementById('input-customer-name');
      if (nameInput && nameInput.value.trim()) {
        Store.customerName = nameInput.value.trim();
      }
      
      const customer = Store.customerName || 'Cliente';
      const subtotal = Store.cartItems.reduce((acc, i) => acc + (i.price * i.qty), 0);
      const deliveryFee = Store.isDelivery ? 2000 : 0;
      const total = subtotal + deliveryFee;

      let msg = `¡Hola Comiglori! Quiero realizar un pedido:\n\n*Cliente:* ${customer}\n\n*Productos:*\n`;
      Store.cartItems.forEach(item => {
        msg += `• ${item.title} (x${item.qty}) - $${(item.price * item.qty).toLocaleString('en-US')}\n`;
        if (item.tag && !item.tag.startsWith('x')) msg += `  - ${item.tag}\n`;
        if (item.details && item.details !== 'Sin detalles del usuario') msg += `  - Nota: ${item.details}\n`;
      });

      if (Store.isDelivery) {
        msg += `\n*Envío a domicilio:* ${Store.deliveryAddress || 'cr14 n2-22'} ($2,000 COP)\n`;
      } else {
        msg += `\n*Recogida en tienda*\n`;
      }

      msg += `\n*TOTAL:* $${total.toLocaleString('en-US')} COP`;

      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(msg)}`;
      window.open(whatsappUrl, '_blank');

      Store.registrarPedido(customer, Store.isDelivery);
      Store.setModal(null);
      Store.cartItems = [];
      showGlobalToast('¡Pedido enviado con éxito!');
      Store.setScreen('home');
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
      let priceRaw = priceInput ? priceInput.value.trim() : (Store.newProductForm.price || '');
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
        stock: 10,           // existencias iniciales del producto nuevo (se ajustan con − / +)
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
      Store.setModal(null);
    }
    // Enviar con tecla Enter en contraseñas o direcciones
    if (e.key === 'Enter') {
      if (e.target.id === 'admin-auth-password') {
        const submitBtn = document.getElementById('btn-admin-auth-submit');
        if (submitBtn) submitBtn.click();
      }
      if (e.target.id === 'input-delivery-address') {
        const submitAddrBtn = document.getElementById('btn-submit-delivery-address');
        if (submitAddrBtn) submitAddrBtn.click();
      }
    }
  });

  // Limpiar mensaje de error de contraseña al escribir
  app.addEventListener('input', (e) => {
    if (e.target.id === 'admin-auth-password') {
      const errorMsg = document.getElementById('admin-auth-error');
      if (errorMsg) errorMsg.classList.add('hidden');
    }
  });
}

// Notificaciones globales toast
function showGlobalToast(msg) {
  const existing = document.getElementById('global-toast-notification');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'global-toast-notification';
  toast.className = 'fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-black text-white px-5 py-2.5 rounded-full border border-white/20 shadow-2xl animate-fade-in text-center select-none';
  toast.innerHTML = `<span class="font-poppins font-bold text-xs">${msg}</span>`;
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
  renderApp();
  setupEvents();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

})();
