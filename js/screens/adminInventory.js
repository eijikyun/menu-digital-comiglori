import { Icons } from '../components/icons.js';
import { retroPatternBg } from '../components/retroPatternBg.js';
import { Store, STOCK_CRITICO, esc } from '../store.js';

// Pantalla de inventario de administrador

// Estado local para alternar modo de eliminación
let isDeleteMode = false;

export function setInventoryDeleteMode(val) {
  isDeleteMode = val;
}

export function getInventoryDeleteMode() {
  return isDeleteMode;
}

export function renderAdminInventory() {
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
