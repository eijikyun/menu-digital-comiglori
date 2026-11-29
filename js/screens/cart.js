import { UI } from '../components/uiComponents.js';
import { floatingNav } from '../components/floatingNav.js';
import { Store, esc } from '../store.js';

// Pantalla del carrito de compras
export function renderCart() {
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
