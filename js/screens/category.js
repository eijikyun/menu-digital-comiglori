import { Store, CATEGORIES, CATEGORY_IMAGES, esc } from '../store.js';
import { UI } from '../components/uiComponents.js';

// Pantalla de detalle de categoría
export function renderCategory() {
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
