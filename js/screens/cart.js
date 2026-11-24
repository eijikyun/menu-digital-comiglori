import { Icons } from '../components/icons.js';
import { Store } from '../store.js';

// Pantalla del carrito de compras
export function renderCart() {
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
