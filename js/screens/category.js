import { Icons } from '../components/icons.js';
import { Store, esc, CATEGORY_IMAGES } from '../store.js';

// Pantalla de detalle de categoría
export function renderCategory() {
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
