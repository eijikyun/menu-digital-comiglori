import { Icons } from './icons.js';

// Biblioteca de componentes de diseño UI de Comiglori

export const UI = {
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
