import { Icons } from './icons.js';

// Barra de navegación flotante inferior
export function floatingNav(activeTab = 'home', cartCount = 1, isEmbedded = false) {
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
