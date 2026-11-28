import { Store, ROLES } from './store.js';
import { iniciarSesion } from './api.js';

// Importación de pantallas
import { renderHome } from './screens/home.js';
import { renderCategory } from './screens/category.js';
import { renderCart } from './screens/cart.js';
import { renderAdminAuth } from './screens/adminAuth.js';
import { renderAdminProfiles } from './screens/adminProfiles.js';
import { renderAdminDashboard } from './screens/adminDashboard.js';
import { renderAdminInventory, setInventoryDeleteMode, getInventoryDeleteMode } from './screens/adminInventory.js';
import { renderSales } from './screens/sales.js';
import { renderKitchen } from './screens/kitchen.js';
import { renderAdminReports, toggleReportsDropdown, setReportsDropdownOpen } from './screens/adminReports.js';
import { renderAdminRoles } from './screens/adminRoles.js';

// Componentes globales
import { floatingNav } from './components/floatingNav.js';
import { renderModals } from './components/modals.js';

// Orden en que se arma la pantalla
function renderApp() {
    const app = document.getElementById('app');
    if (!app) return;

    // Las pantallas del personal piden sesión y solo se abren si el rol las tiene permitidas
    const esDelPersonal = Object.values(ROLES).some(r => r.pantallas.includes(Store.currentScreen));
    if (esDelPersonal) {
        const permitidas = Store.sesion ? ROLES[Store.sesion.rol].pantallas : [];
        if (!permitidas.includes(Store.currentScreen)) {
            Store.currentScreen = Store.sesion ? ROLES[Store.sesion.rol].inicio : 'admin_auth';
        }
    }

    // Renderizar la pantalla según el estado actual
    let screenHtml = '';
    switch (Store.currentScreen) {
        case 'home':
            screenHtml = renderHome();
            break;
        case 'category':
            screenHtml = renderCategory();
            break;
        case 'cart':
            screenHtml = renderCart();
            break;
        case 'admin_auth':
            screenHtml = renderAdminAuth();
            break;
        case 'admin_profiles':
            screenHtml = renderAdminProfiles();
            break;
        case 'admin_dashboard':
            screenHtml = renderAdminDashboard();
            break;
        case 'admin_inventory':
            screenHtml = renderAdminInventory();
            break;
        case 'sales':
            screenHtml = renderSales();
            break;
        case 'kitchen':
            screenHtml = renderKitchen();
            break;
        case 'admin_reports':
            screenHtml = renderAdminReports();
            break;
        case 'admin_roles':
            screenHtml = renderAdminRoles();
            break;
        default:
            screenHtml = renderHome();
    }

    // Barra de navegación flotante
    const isShoppingScreen = ['home', 'category'].includes(Store.currentScreen);
    const navHtml = isShoppingScreen ? floatingNav('home', Store.cartItems.length) : '';

    // Modales y ventanas emergentes
    const modalsHtml = renderModals();

    // Ensamblaje final en el DOM
    const avisos = {
        agregado: { texto: 'Producto agregado a la cola de cocina', sub: '', borde: 'border-black' },
        cancelado: { texto: 'Pedido cancelado', sub: '', borde: 'border-[#EF4444]' },
        realizado: { texto: 'Producto realizado', sub: 'Continúe con el siguiente producto en la cola', borde: 'border-black' },
    };
    const av = avisos[Store.avisoGestion];
    const avisoHtml = av ? `
        <div class="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/40 pointer-events-none">
            <div class="bg-black rounded-[28px] border-[4px] ${av.borde} px-8 py-10 max-w-[420px] text-center shadow-2xl" style="animation: fadeIn .2s ease">
                <p class="font-bagel text-[#EE5622] text-[30px] leading-tight">${av.texto}</p>
                ${av.sub ? `<p class="font-bagel text-white text-[24px] leading-tight mt-3">${av.sub}</p>` : ''}
            </div>
        </div>` : '';
    app.innerHTML = `${screenHtml}${navHtml}${modalsHtml}${avisoHtml}`;
}

// Gestión global de eventos
let eventsInitialized = false;

function setupEvents() {
    if (eventsInitialized) return;
    const app = document.getElementById('app');
    if (!app) return;
    eventsInitialized = true;

    // Eventos de entrada de texto
    app.addEventListener('input', (e) => {
        // Búsqueda en pantalla de inicio
        if (e.target.id === 'home-search-input') {
            Store.searchQuery = e.target.value;
            renderApp();
            // Restaurar el foco y la posición del cursor en el input de búsqueda
            const newInput = document.getElementById('home-search-input');
            if (newInput) {
                newInput.focus();
                newInput.setSelectionRange(newInput.value.length, newInput.value.length);
            }
        } 
        // Nota de cocina en modal de opciones
        else if (e.target.id === 'modal-kitchen-note' && Store.productModal) {
            Store.productModal.note = e.target.value;
        } 
        // Nombre del cliente en factura
        else if (e.target.id === 'input-customer-name') {
            Store.customerName = e.target.value;
        } 
        // Nombre en formulario de nuevo producto
        else if (e.target.id === 'input-new-prod-name' && Store.newProductForm) {
            Store.newProductForm.name = e.target.value;
        } 
        // Precio en formulario de nuevo producto
        else if (e.target.id === 'input-new-prod-price' && Store.newProductForm) {
            Store.newProductForm.price = e.target.value;
        }
    });

    // Eventos de cambio
    app.addEventListener('change', (e) => {
        // Checkbox de menú desplegable en modal de nuevo producto
        if (e.target.id === 'chk-new-prod-dropdown' && Store.newProductForm) {
            Store.newProductForm.includeDropdown = e.target.checked;
        }
    });

    // Eventos de clic
    app.addEventListener('click', (e) => {
        // Navegación por data-nav
        const navBtn = e.target.closest('[data-nav]');
        if (navBtn) {
            const dest = navBtn.getAttribute('data-nav');
            Store.setScreen(dest);
            return;
        }

        // Botones de retroceso y acciones generales
        const actionBtn = e.target.closest('[data-action]');
        if (actionBtn) {
            const act = actionBtn.getAttribute('data-action');
            if (act === 'back-to-home') Store.setScreen('home');
            if (act === 'logout') {
                Store.cerrarSesion();
                Store.setScreen('home');
            }
            if (act === 'back-to-profiles') Store.setScreen('admin_profiles');
            if (act === 'back-to-dashboard') Store.setScreen('admin_dashboard');
            return;
        }

        // Botón de acceso administrador en el inicio
        if (e.target.closest('#btn-go-admin')) {
            Store.setScreen(Store.sesion ? ROLES[Store.sesion.rol].inicio : 'admin_auth');
            return;
        }

        // Selección de perfil de administración
        const profileBtn = e.target.closest('[data-select-profile]');
        if (profileBtn) {
            const dest = profileBtn.getAttribute('data-select-profile');
            Store.setScreen(dest);
            return;
        }

        // Navegación dentro del panel de administración
        const adminDestBtn = e.target.closest('[data-admin-dest]');
        if (adminDestBtn) {
            const dest = adminDestBtn.getAttribute('data-admin-dest');
            Store.setScreen(dest);
            return;
        }

        // Selección de categoría desde el carrusel superior
        const catBtn = e.target.closest('[data-select-category]');
        if (catBtn) {
            const cat = catBtn.getAttribute('data-select-category');
            Store.selectedCategory = cat;
            Store.setScreen('category');
            return;
        }

        // Apertura de modal de opciones al hacer clic en producto
        const addProdBtn = e.target.closest('[data-add-product-id]');
        if (addProdBtn) {
            e.stopPropagation();
            const pId = addProdBtn.getAttribute('data-add-product-id');
            const prod = Store.products.find(p => p.id === pId);
            if (prod) {
                Store.openProductModal(prod);
            }
            return;
        }

        const prodCard = e.target.closest('.product-card');
        if (prodCard) {
            const pId = prodCard.getAttribute('data-product-id');
            const prod = Store.products.find(p => p.id === pId);
            if (prod) {
                Store.openProductModal(prod);
            }
            return;
        }

        // Controles de cantidad en el Carrito
        const removeCartBtn = e.target.closest('[data-cart-remove]');
        if (removeCartBtn) {
            const cId = removeCartBtn.getAttribute('data-cart-remove');
            Store.removeCartItem(cId);
            showGlobalToast('Producto devuelto del carrito');
            return;
        }

        const qtyIncBtn = e.target.closest('[data-cart-qty-inc]');
        if (qtyIncBtn) {
            const cId = qtyIncBtn.getAttribute('data-cart-qty-inc');
            Store.updateCartQty(cId, 1);
            return;
        }

        const qtyDecBtn = e.target.closest('[data-cart-qty-dec]');
        if (qtyDecBtn) {
            const cId = qtyDecBtn.getAttribute('data-cart-qty-dec');
            Store.updateCartQty(cId, -1);
            return;
        }

        // Botón de iniciar pedido hacia modal de domicilio
        if (e.target.closest('#btn-checkout-whatsapp')) {
            Store.setModal('delivery_question');
            return;
        }

        // Inicio de sesión del personal contra el servidor
        if (e.target.closest('#btn-admin-auth-submit')) {
            const email = document.getElementById('admin-auth-email').value.trim();
            const password = document.getElementById('admin-auth-password').value;
            const errorMsg = document.getElementById('admin-auth-error');
            const boton = e.target.closest('#btn-admin-auth-submit');
            boton.disabled = true;
            iniciarSesion(email, password)
                .then(({ usuario, token }) => {
                    Store.iniciarSesion(usuario, token);
                    Store.setScreen(ROLES[usuario.rol].inicio);
                })
                .catch(error => {
                    boton.disabled = false;
                    errorMsg.textContent = error.message;
                    errorMsg.classList.remove('hidden');
                });
            return;
        }

        // Inventario de Administrador: Modo eliminar y Nuevo producto
        if (e.target.closest('#btn-inventory-toggle-delete')) {
            setInventoryDeleteMode(!getInventoryDeleteMode());
            renderApp();
            return;
        }

        const deleteProdBtn = e.target.closest('[data-delete-product-id]');
        if (deleteProdBtn) {
            e.stopPropagation();
            const pId = deleteProdBtn.getAttribute('data-delete-product-id');
            Store.products = Store.products.filter(p => p.id !== pId);
            renderApp();
            return;
        }

        if (e.target.closest('#btn-inventory-new-product')) {
            Store.setModal('new_product');
            return;
        }

        // Pantalla de Ventas
        const salesAcceptBtn = e.target.closest('[data-sales-accept]');
        if (salesAcceptBtn) {
            const sId = salesAcceptBtn.getAttribute('data-sales-accept');
            Store.handleSalesAction(sId);
            return;
        }

        const salesRejectBtn = e.target.closest('[data-sales-reject]');
        if (salesRejectBtn) {
            const sId = salesRejectBtn.getAttribute('data-sales-reject');
            Store.handleSalesAction(sId, false);
            return;
        }

        // Pantalla de Cocina
        // Opciones de "¿Cómo lo quieres?": tipo de arepa o tamaño de bebida
        const optBtn = e.target.closest('[data-set-option]');
        if (optBtn) {
            const noteInput = document.getElementById('modal-kitchen-note');
            if (noteInput && Store.productModal) Store.productModal.note = noteInput.value;
            Store.setModalOption(optBtn.getAttribute('data-set-option'), optBtn.getAttribute('data-value'));
            return;
        }

        // Inventario: ajustar stock con los botones − y +
        const stockBtn = e.target.closest('[data-stock-delta]');
        if (stockBtn) {
            Store.ajustarStock(stockBtn.getAttribute('data-stock-id'), Number(stockBtn.getAttribute('data-stock-delta')));
            return;
        }

        if (e.target.closest('#btn-kitchen-complete')) {
            Store.markKitchenOrderDone();
            return;
        }

        // Pantalla de Reportes: Filtro desplegable
        if (e.target.closest('#btn-toggle-reports-dropdown')) {
            toggleReportsDropdown();
            renderApp();
            return;
        }

        const reportFilterBtn = e.target.closest('[data-select-report-filter]');
        if (reportFilterBtn) {
            const f = reportFilterBtn.getAttribute('data-select-report-filter');
            Store.reportsFilter = f;
            setReportsDropdownOpen(false);
            renderApp();
            return;
        }

        // Notificaciones Toast de Roles
        const toastBtn = e.target.closest('[data-toast]');
        if (toastBtn) {
            const msg = toastBtn.getAttribute('data-toast');
            showGlobalToast(msg);
            return;
        }

        // Acciones dentro de Ventanas Modales
        // Cerrar modal al hacer clic en el fondo oscuro o botón cerrar
        if (e.target.closest('[data-modal-close]')) {
            Store.setModal(null);
            return;
        }

        // Alternar adicional de producto
        const toggleAddonBtn = e.target.closest('[data-toggle-addon]');
        if (toggleAddonBtn) {
            const addon = toggleAddonBtn.getAttribute('data-toggle-addon');
            const noteInput = document.getElementById('modal-kitchen-note');
            if (noteInput && Store.productModal) {
                Store.productModal.note = noteInput.value;
            }
            Store.toggleProductAddon(addon);
            return;
        }

        // Reiniciar cantidad en modal de opciones
        if (e.target.closest('[data-modal-qty-return]')) {
            const noteInput = document.getElementById('modal-kitchen-note');
            if (noteInput && Store.productModal) {
                Store.productModal.note = noteInput.value;
            }
            Store.resetProductModalQty();
            return;
        }

        // Cambiar cantidad en modal de opciones
        const qtyDeltaBtn = e.target.closest('[data-modal-qty-delta]');
        if (qtyDeltaBtn) {
            const delta = parseInt(qtyDeltaBtn.getAttribute('data-modal-qty-delta'), 10) || 0;
            const noteInput = document.getElementById('modal-kitchen-note');
            if (noteInput && Store.productModal) {
                Store.productModal.note = noteInput.value;
            }
            Store.updateProductModalQty(delta);
            return;
        }

        // Confirmar adición de producto personalizado al carrito
        if (e.target.closest('#btn-modal-confirm-add')) {
            const noteInput = document.getElementById('modal-kitchen-note');
            if (noteInput && Store.productModal) {
                Store.productModal.note = noteInput.value;
            }
            const prodName = Store.selectedProduct ? (Store.selectedProduct.title || Store.selectedProduct.name) : 'Producto';
            Store.confirmAddProductModal();
            showGlobalToast(`¡${prodName} agregado al carrito!`);
            return;
        }

        // Flujo de confirmación de domicilio
        if (e.target.closest('#btn-delivery-yes')) {
            Store.isDelivery = true;
            Store.setModal('delivery_address');
            return;
        }

        if (e.target.closest('#btn-delivery-no')) {
            Store.isDelivery = false;
            Store.setModal('order_invoice');
            return;
        }

        if (e.target.closest('#btn-submit-delivery-address')) {
            const addrInput = document.getElementById('input-delivery-address');
            if (addrInput) {
                Store.deliveryAddress = addrInput.value || 'Dirección no especificada';
            }
            Store.setModal('order_invoice');
            return;
        }

        // Envío del pedido final por WhatsApp
        if (e.target.closest('#btn-send-whatsapp-order')) {
            const nameInput = document.getElementById('input-customer-name');
            if (nameInput && nameInput.value.trim()) {
                Store.customerName = nameInput.value.trim();
            }
      
            const customer = Store.customerName || 'Cliente';
            const subtotal = Store.cartItems.reduce((acc, i) => acc + (i.price * i.qty), 0);
            const deliveryFee = Store.isDelivery ? 2000 : 0;
            const total = subtotal + deliveryFee;

            let msg = `¡Hola Comiglori! Quiero realizar un pedido:\n\n*Cliente:* ${customer}\n\n*Productos:*\n`;
            Store.cartItems.forEach(item => {
                msg += `• ${item.title} (x${item.qty}) - $${(item.price * item.qty).toLocaleString('en-US')}\n`;
                if (item.tag && !item.tag.startsWith('x')) msg += `  - ${item.tag}\n`;
                if (item.details && item.details !== 'Sin detalles del usuario') msg += `  - Nota: ${item.details}\n`;
            });

            if (Store.isDelivery) {
                msg += `\n*Envío a domicilio:* ${Store.deliveryAddress || 'cr14 n2-22'} ($2,000 COP)\n`;
            } else {
                msg += `\n*Recogida en tienda*\n`;
            }

            msg += `\n*TOTAL:* $${total.toLocaleString('en-US')} COP`;

            const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(msg)}`;
            window.open(whatsappUrl, '_blank');

            Store.registrarPedido(customer, Store.isDelivery);
            Store.setModal(null);
            Store.cartItems = [];
            showGlobalToast('¡Pedido enviado con éxito!');
            Store.setScreen('home');
            return;
        }

        // --- acciones del modal de nuevo producto ---
        // Agregar nueva categoría
        if (e.target.closest('#btn-cat-add')) {
            const name = prompt('Nombre de la nueva categoría:');
            if (name && name.trim()) {
                Store.addCategory(name.trim());
                showGlobalToast(`Categoría "${name.trim()}" agregada`);
            }
            return;
        }

        // Eliminar categoría actual
        if (e.target.closest('#btn-cat-delete')) {
            const currentCat = Store.newProductForm.category;
            if (Store.categories.length <= 1) {
                showGlobalToast('No puedes eliminar la única categoría');
                return;
            }
            if (confirm(`¿Deseas eliminar la categoría "${currentCat}"?`)) {
                Store.removeCategory(currentCat);
                showGlobalToast(`Categoría "${currentCat}" eliminada`);
            }
            return;
        }

        // Renombrar categoría actual
        if (e.target.closest('#btn-cat-edit')) {
            const currentCat = Store.newProductForm.category;
            const newName = prompt(`Editar nombre de la categoría "${currentCat}":`, currentCat);
            if (newName && newName.trim() && newName.trim() !== currentCat) {
                Store.renameCategory(currentCat, newName.trim());
                showGlobalToast(`Categoría renombrada a "${newName.trim()}"`);
            }
            return;
        }

        // Desplegar menú de categorías en modal de nuevo producto
        if (e.target.closest('#btn-toggle-cat-dropdown')) {
            Store.newProductForm.showCategoryDropdown = !Store.newProductForm.showCategoryDropdown;
            Store.notify();
            return;
        }

        // Seleccionar categoría del menú desplegable
        const selectCatBtn = e.target.closest('[data-select-new-cat]');
        if (selectCatBtn) {
            const cat = selectCatBtn.getAttribute('data-select-new-cat');
            Store.newProductForm.category = cat;
            Store.newProductForm.showCategoryDropdown = false;
            Store.notify();
            return;
        }

        // Abrir/cerrar selector de íconos o imágenes
        if (e.target.closest('#btn-select-prod-icon')) {
            Store.newProductForm.showIconPicker = !Store.newProductForm.showIconPicker;
            Store.notify();
            return;
        }

        // Seleccionar ícono del selector
        const pickIconBtn = e.target.closest('[data-pick-icon]');
        if (pickIconBtn) {
            const iconPath = pickIconBtn.getAttribute('data-pick-icon');
            const iconLabel = pickIconBtn.getAttribute('data-icon-label');
            Store.newProductForm.image = iconPath;
            Store.newProductForm.iconLabel = iconLabel;
            Store.newProductForm.showIconPicker = false;
            Store.notify();
            return;
        }

        // Agregar adicional a la lista de añadidos
        if (e.target.closest('#btn-add-checklist-item')) {
            const item = prompt('Ingresa el nombre del adicional (ej: Queso extra (+500 COP)):');
            if (item && item.trim()) {
                if (!Store.newProductForm.addons) Store.newProductForm.addons = [];
                Store.newProductForm.addons.push(item.trim());
                Store.notify();
            }
            return;
        }

        // Eliminar adicional de la lista
        const removeAddonBtn = e.target.closest('[data-remove-addon-idx]');
        if (removeAddonBtn) {
            const idx = parseInt(removeAddonBtn.getAttribute('data-remove-addon-idx'), 10);
            if (Store.newProductForm.addons && idx >= 0) {
                Store.newProductForm.addons.splice(idx, 1);
                Store.notify();
            }
            return;
        }

        // Guardar nuevo producto en el inventario
        if (e.target.closest('#btn-save-new-product')) {
            const nameInput = document.getElementById('input-new-prod-name');
            const priceInput = document.getElementById('input-new-prod-price');

            const name = nameInput ? nameInput.value.trim() : (Store.newProductForm.name || '');
            let priceRaw = priceInput ? priceInput.value.trim() : (Store.newProductForm.price || '');
            const numericPrice = parseInt(String(priceRaw).replace(/[^0-9]/g, ''), 10) || 5000;

            if (!name) {
                showGlobalToast('Por favor ingresa el nombre del producto');
                if (nameInput) nameInput.focus();
                return;
            }

            const cat = Store.newProductForm.category || (Store.categories[0] || 'Arepas');
            const img = Store.newProductForm.image || './assets/img_arepa_queso.jpg';

            Store.products.push({
                id: 'prod_' + Date.now(),
                name: name,
                title: name,
                category: cat,
                price: numericPrice,
                priceStr: `${numericPrice.toLocaleString('en-US')}-COP`,
                image: img,
                stock: 10,           // existencias iniciales del producto nuevo (se ajustan con − / +)
                tipo: 'simple',
                popular: false
            });

            Store.resetNewProductForm();
            Store.setModal(null);
            showGlobalToast('¡Producto agregado con éxito!');
            return;
        }
    });

    // Accesos directos de teclado
    document.addEventListener('keydown', (e) => {
        // Cerrar modal con la tecla Escape
        if (e.key === 'Escape' && Store.activeModal) {
            Store.setModal(null);
        }
        // Enviar con tecla Enter en contraseñas o direcciones
        if (e.key === 'Enter') {
            if (e.target.id === 'admin-auth-password' || e.target.id === 'admin-auth-email') {
                const submitBtn = document.getElementById('btn-admin-auth-submit');
                if (submitBtn) submitBtn.click();
            }
            if (e.target.id === 'input-delivery-address') {
                const submitAddrBtn = document.getElementById('btn-submit-delivery-address');
                if (submitAddrBtn) submitAddrBtn.click();
            }
        }
    });

    // Limpiar mensaje de error de contraseña al escribir
    app.addEventListener('input', (e) => {
        if (e.target.id === 'admin-auth-password' || e.target.id === 'admin-auth-email') {
            const errorMsg = document.getElementById('admin-auth-error');
            if (errorMsg) errorMsg.classList.add('hidden');
        }
    });
}

// Notificaciones globales toast
function showGlobalToast(msg) {
    const existing = document.getElementById('global-toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'global-toast-notification';
    toast.className = 'fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-black text-white px-5 py-2.5 rounded-full border border-white/20 shadow-2xl animate-fade-in text-center select-none';
    toast.innerHTML = `<span class="font-poppins font-bold text-xs">${msg}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
        if (toast) toast.remove();
    }, 2200);
}

// Inicialización y suscripción del store
Store.subscribe(() => {
    renderApp();
});

function initApp() {
    Store.cargarSesion();
    renderApp();
    setupEvents();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
