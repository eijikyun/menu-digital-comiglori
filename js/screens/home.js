import { Icons } from '../components/icons.js';
import { Store, esc, CATEGORY_IMAGES } from '../store.js';

// Pantalla principal del menú
export function renderHome() {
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
