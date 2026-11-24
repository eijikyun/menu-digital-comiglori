import { Icons } from '../components/icons.js';
import { retroPatternBg } from '../components/retroPatternBg.js';
import { Store } from '../store.js';

// Pantalla de comandas de cocina
export function renderKitchen() {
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
