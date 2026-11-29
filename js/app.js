import { Store, ROLES } from './store.js';
import {
    iniciarSesion, registrarCliente, consultarPerfil, solicitarMesa, consultarAtencion, unirseAMesa,
    enviarPedido, listarMesas, accionMesa, listarPedidos, cambiarEstadoPedido
} from './api.js';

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
import { renderClienteAuth } from './screens/clienteAuth.js';

// Componentes globales
import { floatingNav } from './components/floatingNav.js';
import { renderModals } from './components/modals.js';
import { UI } from './components/uiComponents.js';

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
        case 'cliente_auth':
            screenHtml = renderClienteAuth();
            break;
        default:
            screenHtml = renderHome();
    }

    // Barra de navegación flotante
    const isShoppingScreen = ['home', 'category'].includes(Store.currentScreen);
    const navHtml = isShoppingScreen ? floatingNav('home', Store.cartItems.length) + UI.BotonEscanear() : '';

    // Modales y ventanas emergentes
    const modalsHtml = renderModals();

    // Ensamblaje final en el DOM
    app.innerHTML = `${screenHtml}${navHtml}${modalsHtml}`;
    vigilarPantallaPersonal();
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
            if (act === 'back-to-cart') Store.setScreen('cart');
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
            const esPersonal = Store.sesion && Store.sesion.rol !== 'Cliente';
            Store.setScreen(esPersonal ? ROLES[Store.sesion.rol].inicio : 'admin_auth');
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

        // Pedir: requiere mesa abierta o cuenta de cliente
        if (e.target.closest('#btn-hacer-pedido')) {
            if (Store.cartItems.length === 0) {
                showGlobalToast('Tu carrito está vacío');
            } else if (Store.mesa && Store.mesa.estado === 'Aprobada') {
                Store.setModal('order_invoice');
            } else if (Store.sesion && Store.sesion.rol === 'Cliente') {
                Store.setModal('delivery_question');
            } else if (Store.mesa && Store.mesa.estado === 'Pendiente') {
                Store.setModal('mesa_estado');
            } else {
                Store.setModal('pedir_requisito');
            }
            return;
        }

        // Escanear el QR de la mesa
        if (e.target.closest('#btn-abrir-escaner') || e.target.closest('[data-abrir-escaner]')) {
            iniciarEscaner();
            return;
        }

        if (e.target.closest('[data-cerrar-escaner]')) {
            detenerEscaner();
            Store.setModal(null);
            return;
        }

        // Unirse a una mesa ocupada con el código de 4 dígitos
        if (e.target.closest('#btn-unirse-mesa')) {
            const codigo = document.getElementById('input-codigo-mesa').value.trim();
            const errorMsg = document.getElementById('mesa-error');
            if (!/^[0-9]{4}$/.test(codigo)) {
                errorMsg.textContent = 'Escribe los 4 dígitos del código';
                errorMsg.classList.remove('hidden');
                return;
            }
            unirseAMesa(Store.mesa.codigoQr, codigo)
                .then(r => {
                    Store.guardarMesa({
                        ...Store.mesa,
                        token: r.token,
                        estado: 'Aprobada',
                        codigoAcceso: r.codigoAcceso,
                        mensaje: null
                    });
                    Store.setModal('mesa_estado');
                    vigilarMesa();
                })
                .catch(error => {
                    errorMsg.textContent = error.message;
                    errorMsg.classList.remove('hidden');
                });
            return;
        }

        if (e.target.closest('[data-olvidar-mesa]')) {
            Store.guardarMesa(null);
            Store.setModal(null);
            return;
        }

        // Cuenta del cliente: cambiar entre ingresar y crear cuenta
        const modoBtn = e.target.closest('[data-modo-cuenta]');
        if (modoBtn) {
            Store.modoCuenta = modoBtn.getAttribute('data-modo-cuenta');
            renderApp();
            return;
        }

        // Cuenta del cliente: ingresar o registrarse
        if (e.target.closest('#btn-cuenta-cliente')) {
            const valor = (id) => (document.getElementById(id)?.value || '').trim();
            const errorMsg = document.getElementById('cliente-error');
            const mostrarError = (texto) => {
                errorMsg.textContent = texto;
                errorMsg.classList.remove('hidden');
            };
            const registro = Store.modoCuenta === 'registro';
            const datos = {
                email: valor('cliente-email'),
                password: document.getElementById('cliente-password').value
            };
            if (registro) {
                Object.assign(
                    datos,
                    {
                        nombres: valor('cliente-nombres'),
                        apellidos: valor('cliente-apellidos'),
                        telefono: valor('cliente-telefono')
                    }
                );
                if (datos.nombres.length < 2 || datos.apellidos.length < 2) {
                    return mostrarError('Escribe tus nombres y apellidos');
                }
                if (!/^3[0-9]{9}$/.test(datos.telefono)) {
                    return mostrarError('El celular debe tener 10 dígitos y empezar por 3');
                }
                if (datos.password.length < 8) return mostrarError('La contraseña debe tener al menos 8 caracteres');
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(datos.email)) return mostrarError('El correo no es válido');
            if (!datos.password) return mostrarError('Escribe tu contraseña');

            const boton = e.target.closest('#btn-cuenta-cliente');
            boton.disabled = true;
            (registro ? registrarCliente(datos) : iniciarSesion(datos.email, datos.password))
                .then(({ usuario, token }) => {
                    if (usuario.rol === 'Cliente') {
                        boton.disabled = false;
                        errorMsg.textContent = 'Esta es una cuenta de cliente. Para pedir usa el carrito.';
                        errorMsg.classList.remove('hidden');
                        return;
                    }
                    Store.iniciarSesion(usuario, token);
                    if (usuario.rol === 'Cliente') {
                        Store.setScreen('cart');
                        showGlobalToast(`Hola, ${usuario.nombre}`);
                    } else {
                        Store.setScreen(ROLES[usuario.rol].inicio);
                    }
                })
                .catch(error => {
                    boton.disabled = false;
                    mostrarError(error.message);
                });
            return;
        }

        // Ventas: acciones sobre las mesas
        const mesaBtn = e.target.closest('[data-mesa-accion]');
        if (mesaBtn) {
            const numero = Number(mesaBtn.getAttribute('data-mesa-numero'));
            const accion = mesaBtn.getAttribute('data-mesa-accion');
            const peticion = accion === 'desbloquear'
                ? accionMesa(numero, 'bloquear', { bloquear: false })
                : accionMesa(numero, accion);
            mesaBtn.disabled = true;
            peticion
                .then(r => showGlobalToast(r.mensaje))
                .catch(error => showGlobalToast(error.message))
                .finally(cargarDatosPersonal);
            return;
        }

        // Ventas y Cocina: avanzar el estado de un pedido
        const pedidoBtn = e.target.closest('[data-pedido-accion]');
        if (pedidoBtn) {
            pedidoBtn.disabled = true;
            cambiarEstadoPedido(
                Number(pedidoBtn.getAttribute('data-pedido-id')),
                pedidoBtn.getAttribute('data-pedido-accion')
            )
                .then(r => showGlobalToast(r.mensaje))
                .catch(error => showGlobalToast(error.message))
                .finally(cargarDatosPersonal);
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
                    if (usuario.rol === 'Cliente') {
                        boton.disabled = false;
                        errorMsg.textContent = 'Esta es una cuenta de cliente. Para pedir usa el carrito.';
                        errorMsg.classList.remove('hidden');
                        return;
                    }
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
            Store.ajustarStock(
                stockBtn.getAttribute('data-stock-id'),
                Number(stockBtn.getAttribute('data-stock-delta'))
            );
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
            detenerEscaner();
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
            const prodName = Store.selectedProduct
                ? (Store.selectedProduct.title || Store.selectedProduct.name)
                : 'Producto';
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
            const direccion = (document.getElementById('input-delivery-address')?.value || '').trim();
            if (direccion.length < 5) {
                showGlobalToast('Escribe la dirección completa: calle, número y barrio');
                return;
            }
            Store.deliveryAddress = direccion;
            Store.setModal('order_invoice');
            return;
        }

        // Enviar el pedido al servidor
        if (e.target.closest('#btn-enviar-pedido')) {
            const nombreInput = document.getElementById('input-customer-name');
            if (nombreInput) Store.customerName = nombreInput.value;
            const errorMsg = document.getElementById('pedido-error');
            const pedido = armarPedido();
            if (pedido.tokenMesa && pedido.nombre.length < 2) {
                errorMsg.textContent = 'Escribe tu nombre para entregarte el pedido';
                errorMsg.classList.remove('hidden');
                return;
            }
            const boton = e.target.closest('#btn-enviar-pedido');
            boton.disabled = true;
            enviarPedido(pedido)
                .then(r => {
                    Store.cartItems = [];
                    Store.setModal(null);
                    Store.setScreen('home');
                    showGlobalToast(`Pedido ${r.numero} enviado. Ventas lo revisará en un momento.`);
                })
                .catch(error => {
                    boton.disabled = false;
                    if (error.estado === 403 && Store.mesa) {
                        Store.guardarMesa({ ...Store.mesa, estado: 'Cerrada', token: null, mensaje: error.message });
                        Store.setModal('mesa_estado');
                        return;
                    }
                    errorMsg.textContent = error.message;
                    errorMsg.classList.remove('hidden');
                });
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
            detenerEscaner();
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
            if (e.target.closest('#form-cuenta-cliente')) {
                document.getElementById('btn-cuenta-cliente')?.click();
            }
            if (e.target.id === 'input-codigo-mesa') {
                document.getElementById('btn-unirse-mesa')?.click();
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

// Mesa por QR: solicitud, espera de aprobación, unirse con código y vigilancia del estado

const CODIGO_QR = /^[a-f0-9]{12}$/;
let lectorQr = null;
let vigilanciaMesa = null;

// Obtiene el código de la mesa desde el texto del QR, que es un enlace con ?mesa=
function codigoDesdeTexto(texto) {
    try {
        const codigo = new URL(texto, window.location.href).searchParams.get('mesa');
        if (codigo && CODIGO_QR.test(codigo)) return codigo;
    } catch {
        // No era un enlace
    }
    return CODIGO_QR.test(texto) ? texto : null;
}

// Pide la apertura de la mesa escaneada y muestra su estado
async function procesarCodigoMesa(codigo) {
    if (!CODIGO_QR.test(codigo || '')) {
        showGlobalToast('Ese QR no es de una mesa de Comiglori');
        return;
    }
    // Si ya tenemos esa mesa abierta en este celular, solo la mostramos
    if (Store.mesa && Store.mesa.codigoQr === codigo && ['Pendiente', 'Aprobada'].includes(Store.mesa.estado)) {
        Store.setModal('mesa_estado');
        return;
    }
    try {
        const respuesta = await solicitarMesa(codigo);
        if (respuesta.estado === 'Pendiente') {
            Store.guardarMesa({
                codigoQr: codigo,
                numero: respuesta.numero,
                token: respuesta.token,
                estado: 'Pendiente'
            });
            vigilarMesa();
        } else {
            Store.guardarMesa({
                codigoQr: codigo,
                numero: respuesta.numero,
                estado: 'Unirse',
                mensaje: respuesta.mensaje
            });
        }
        Store.setModal('mesa_estado');
    } catch (error) {
        showGlobalToast(error.message);
    }
}

// Consulta cada pocos segundos si Ventas aprobó la mesa o si ya se cerró
function vigilarMesa() {
    clearInterval(vigilanciaMesa);
    if (!Store.mesa || !Store.mesa.token) return;
    const revisar = async () => {
        const mesa = Store.mesa;
        if (!mesa || !mesa.token || !['Pendiente', 'Aprobada'].includes(mesa.estado)) {
            clearInterval(vigilanciaMesa);
            return;
        }
        try {
            const atencion = await consultarAtencion(mesa.token);
            if (atencion.estado === 'Aprobada' && mesa.estado !== 'Aprobada') {
                Store.guardarMesa({ ...mesa, estado: 'Aprobada', codigoAcceso: atencion.codigoAcceso });
                Store.setModal('mesa_estado');
            } else if (['Rechazada', 'Vencida', 'Cerrada'].includes(atencion.estado)) {
                const mensajes = {
                    Rechazada: 'Ventas no aprobó la mesa. Si estás sentado en ella, pide ayuda al personal.',
                    Vencida: 'Nadie respondió a tiempo. Escanea de nuevo el QR de tu mesa.',
                    Cerrada: 'La atención de esta mesa terminó. Gracias por visitarnos.'
                };
                Store.guardarMesa({ ...mesa, estado: 'Cerrada', token: null, mensaje: mensajes[atencion.estado] });
                Store.setModal('mesa_estado');
                clearInterval(vigilanciaMesa);
            }
        } catch {
            // Sin conexión: se intenta otra vez en la siguiente vuelta
        }
    };
    vigilanciaMesa = setInterval(revisar, 5000);
    revisar();
}

// Abre la cámara dentro de la página para leer el QR
function iniciarEscaner() {
    Store.setModal('escanear_qr');
    const error = (texto) => {
        const p = document.getElementById('escaner-error');
        if (p) {
            p.textContent = texto;
            p.classList.remove('hidden');
        }
    };
    if (typeof Html5Qrcode === 'undefined') {
        error('No se pudo cargar el lector. Escanea el QR con la cámara de tu celular.');
        return;
    }
    lectorQr = new Html5Qrcode('lector-qr');
    lectorQr.start({ facingMode: 'environment' }, { fps: 10, qrbox: 220 }, async (texto) => {
        await detenerEscaner();
        const codigo = codigoDesdeTexto(texto);
        if (codigo) procesarCodigoMesa(codigo);
        else {
            Store.setModal(null);
            showGlobalToast('Ese QR no es de una mesa de Comiglori');
        }
    }).catch(() => error('No se pudo usar la cámara. Revisa el permiso o escanea con la cámara de tu celular.'));
}

// Apaga la cámara si está encendida
async function detenerEscaner() {
    if (lectorQr) {
        try {
            if (lectorQr.isScanning) await lectorQr.stop();
            lectorQr.clear();
        } catch {
            // La cámara ya estaba apagada
        }
        lectorQr = null;
    }
}

// Datos del personal: Ventas ve mesas y pedidos, Cocina ve los pedidos en preparación
let actualizacionPersonal = null;

async function cargarDatosPersonal() {
    const pantalla = Store.currentScreen;
    if (!Store.sesion || !['sales', 'kitchen'].includes(pantalla)) {
        clearInterval(actualizacionPersonal);
        actualizacionPersonal = null;
        return;
    }
    try {
        let nuevos;
        if (pantalla === 'sales') {
            const [m, p] = await Promise.all([listarMesas(), listarPedidos(['Pendiente', 'Listo'])]);
            nuevos = { mesas: m.mesas, pedidos: p.pedidos, cargado: true };
        } else {
            const p = await listarPedidos(['En preparacion']);
            nuevos = { mesas: [], pedidos: p.pedidos, cargado: true };
        }
        // Solo se repinta si los datos cambiaron
        if (JSON.stringify(nuevos) !== JSON.stringify(Store.personal)) {
            Store.personal = nuevos;
            Store.notify();
        }
    } catch (error) {
        if (error.estado === 401) {
            Store.cerrarSesion();
            Store.setScreen('admin_auth');
            showGlobalToast('La sesión venció, ingresa de nuevo');
        }
    }
}

// Mientras Ventas o Cocina estén abiertas, los datos se actualizan cada 5 segundos
function vigilarPantallaPersonal() {
    const enPersonal = ['sales', 'kitchen'].includes(Store.currentScreen);
    if (enPersonal && !actualizacionPersonal) {
        Store.personal = { mesas: [], pedidos: [], cargado: false };
        cargarDatosPersonal();
        actualizacionPersonal = setInterval(cargarDatosPersonal, 5000);
    }
    if (!enPersonal && actualizacionPersonal) {
        clearInterval(actualizacionPersonal);
        actualizacionPersonal = null;
    }
}

// Arma el pedido del carrito con los datos que pide el servidor
function armarPedido() {
    const lineas = Store.cartItems.map(item => ({
        idProducto: Number(item.productoId),
        cantidad: item.qty,
        opciones: item.opciones || {},
        nota: item.details && item.details !== 'Sin detalles del usuario' ? item.details : null
    }));
    if (Store.mesa && Store.mesa.estado === 'Aprobada') {
        return { lineas, tokenMesa: Store.mesa.token, nombre: (Store.customerName || '').trim() };
    }
    return {
        lineas,
        tipo: Store.isDelivery ? 'Domicilio' : 'Recoger',
        direccion: Store.isDelivery ? Store.deliveryAddress : null
    };
}

// Notificaciones globales toast
function showGlobalToast(msg) {
    const existing = document.getElementById('global-toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'global-toast-notification';
    toast.className = 'fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-black text-white px-5 py-2.5 rounded-full ' +
        'border border-white/20 shadow-2xl animate-fade-in text-center select-none';
    const texto = document.createElement('span');
    texto.className = 'font-poppins font-bold text-xs';
    texto.textContent = msg;
    toast.appendChild(texto);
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
    Store.cargarMesa();
    renderApp();
    setupEvents();

    // La sesión guardada se confirma con el servidor; si el token no sirve, se cierra
    if (Store.sesion) {
        consultarPerfil().catch(error => {
            if (error.estado === 401) {
                Store.cerrarSesion();
                Store.setScreen('home');
            }
        });
    }

    // Si la mesa guardada sigue en curso, se vuelve a vigilar
    if (Store.mesa && Store.mesa.token) vigilarMesa();

    // QR escaneado con la cámara del celular: la página abre con ?mesa=código
    const codigoQr = new URLSearchParams(window.location.search).get('mesa');
    if (codigoQr) {
        window.history.replaceState(null, '', window.location.pathname);
        procesarCodigoMesa(codigoQr);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
