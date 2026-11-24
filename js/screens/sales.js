import { Icons } from '../components/icons.js';
import { retroPatternBg } from '../components/retroPatternBg.js';
import { Store, esc } from '../store.js';

// Pantalla de ventas y caja
export function renderSales() {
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
