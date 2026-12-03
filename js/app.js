import { Store, ROLES, desdeApi } from './store.js';
import {
    iniciarSesion, registrarCliente, consultarPerfil, solicitarMesa, consultarAtencion, unirseAMesa,
    enviarPedido, listarMesas, accionMesa, listarPedidos, cambiarEstadoPedido,
    listarProductos, listarProductosGestion, listarCategorias, listarImagenesProducto, crearProducto,
    actualizarProducto, cambiarStockProducto, cambiarEstadoProducto, eliminarProducto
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

// Pantalla que arma cada valor de Store.currentScreen
const PANTALLAS = {
    home: renderHome,
    category: renderCategory,
    cart: renderCart,
    admin_auth: renderAdminAuth,
    admin_profiles: renderAdminProfiles,
    admin_dashboard: renderAdminDashboard,
    admin_inventory: armarInventario,
    sales: renderSales,
    kitchen: renderKitchen,
    admin_reports: renderAdminReports,
    admin_roles: renderAdminRoles,
    cliente_auth: renderClienteAuth
};

/**
 * Pide los productos la primera vez que se entra al inventario y arma la pantalla.
 * @returns {string} HTML del inventario
 */
function armarInventario() {
    if (!Store.inventario.intentado) cargarInventario();
    return renderAdminInventory();
}

/** Las pantallas del personal piden sesión y solo se abren si el rol las tiene permitidas. */
function aplicarPermisosDePantalla() {
    const esDelPersonal = Object.values(ROLES).some(r => r.pantallas.includes(Store.currentScreen));
    if (!esDelPersonal) return;
    const permitidas = Store.sesion ? ROLES[Store.sesion.rol].pantallas : [];
    if (!permitidas.includes(Store.currentScreen)) {
        Store.currentScreen = Store.sesion ? ROLES[Store.sesion.rol].inicio : 'admin_auth';
    }
}

// Orden en que se arma la pantalla
function renderApp() {
    const app = document.getElementById('app');
    if (!app) return;

    aplicarPermisosDePantalla();

    // El inventario se vuelve a pedir al servidor cada vez que se entra a la pantalla
    if (Store.currentScreen !== 'admin_inventory') Store.inventario.intentado = false;

    // Renderizar la pantalla según el estado actual; un nombre desconocido muestra el inicio
    const armar = Object.hasOwn(PANTALLAS, Store.currentScreen) ? PANTALLAS[Store.currentScreen] : renderHome;
    const screenHtml = armar();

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

// Ayudas que comparten varios manejadores

/**
 * Escribe un mensaje de error en su párrafo y lo hace visible.
 * @param {HTMLElement} elemento Párrafo del error
 * @param {string} texto Mensaje para la persona
 */
function mostrarErrorEn(elemento, texto) {
    elemento.textContent = texto;
    elemento.classList.remove('hidden');
}

/**
 * Vuelve a habilitar el botón que se envió y explica por qué no se pudo.
 * @param {HTMLButtonElement} boton Botón que se había deshabilitado
 * @param {HTMLElement} errorMsg Párrafo del error
 * @param {string} texto Mensaje para la persona
 */
function liberarBotonConError(boton, errorMsg, texto) {
    boton.disabled = false;
    mostrarErrorEn(errorMsg, texto);
}

/**
 * El formulario del personal no admite cuentas de cliente.
 * @param {HTMLButtonElement} boton Botón que se había deshabilitado
 * @param {HTMLElement} errorMsg Párrafo del error
 */
function rechazarCuentaDeCliente(boton, errorMsg) {
    liberarBotonConError(boton, errorMsg, 'Esta es una cuenta de cliente. Para pedir usa el carrito.');
}

/** Guarda la nota para cocina antes de que el modal de producto se vuelva a pintar. */
function conservarNotaDeCocina() {
    const noteInput = document.getElementById('modal-kitchen-note');
    if (noteInput && Store.productModal) Store.productModal.note = noteInput.value;
}

/** Cierra la ventana abierta y apaga la cámara si estaba leyendo un QR. */
function cerrarModal() {
    detenerEscaner();
    Store.setModal(null);
}

// Navegación

// Qué hace cada botón con data-action; un valor que no esté aquí no hace nada
const ACCIONES_DE_BOTON = {
    'back-to-home': () => Store.setScreen('home'),
    'back-to-cart': () => Store.setScreen('cart'),
    logout: () => {
        Store.cerrarSesion();
        Store.setScreen('home');
    },
    'back-to-profiles': () => Store.setScreen('admin_profiles'),
    'back-to-dashboard': () => Store.setScreen('admin_dashboard')
};

/**
 * Botones de retroceso y acciones generales.
 * @param {Element} boton Elemento con data-action
 */
function ejecutarAccionDeBoton(boton) {
    const accion = boton.getAttribute('data-action');
    if (Object.hasOwn(ACCIONES_DE_BOTON, accion)) ACCIONES_DE_BOTON[accion]();
}

/** Botón de acceso del personal en el inicio: con sesión va a su pantalla y sin ella al ingreso. */
function irAlAccesoDelPersonal() {
    const esPersonal = Store.sesion && Store.sesion.rol !== 'Cliente';
    Store.setScreen(esPersonal ? ROLES[Store.sesion.rol].inicio : 'admin_auth');
}

/**
 * Selección de categoría desde el carrusel superior.
 * @param {Element} boton Categoría elegida
 */
function verCategoria(boton) {
    Store.selectedCategory = boton.getAttribute('data-select-category');
    Store.setScreen('category');
}

// Menú y carrito

/**
 * Abre el modal de opciones del producto, si está en el catálogo.
 * @param {string} id Identificador del producto
 */
function abrirOpcionesDeProducto(id) {
    const prod = Store.products.find(p => p.id === id);
    if (prod) Store.openProductModal(prod);
}

/**
 * Botón de agregar: abre las opciones sin que el clic llegue a nada más.
 * @param {Element} boton Elemento con data-add-product-id
 * @param {Event} e Evento de clic
 */
function agregarProducto(boton, e) {
    e.stopPropagation();
    abrirOpcionesDeProducto(boton.getAttribute('data-add-product-id'));
}

/**
 * Quita un producto del carrito.
 * @param {Element} boton Elemento con data-cart-remove
 */
function devolverDelCarrito(boton) {
    Store.removeCartItem(boton.getAttribute('data-cart-remove'));
    showGlobalToast('Producto devuelto del carrito');
}

/**
 * Decide qué ventana se abre al pedir: hace falta una mesa abierta o una cuenta de cliente.
 * @returns {string} Nombre del modal
 */
function modalParaPedir() {
    if (Store.mesa && Store.mesa.estado === 'Aprobada') return 'order_invoice';
    if (Store.sesion && Store.sesion.rol === 'Cliente') return 'delivery_question';
    if (Store.mesa && Store.mesa.estado === 'Pendiente') return 'mesa_estado';
    return 'pedir_requisito';
}

/** Botón Hacer pedido del carrito. */
function hacerPedido() {
    if (Store.cartItems.length === 0) {
        showGlobalToast('Tu carrito está vacío');
        return;
    }
    Store.setModal(modalParaPedir());
}

// Mesa del cliente

/**
 * Guarda la mesa a la que el cliente se unió y empieza a vigilarla.
 * @param {{token: string, codigoAcceso: string}} r Respuesta del servidor
 */
function entrarALaMesa(r) {
    Store.guardarMesa({
        ...Store.mesa,
        token: r.token,
        estado: 'Aprobada',
        codigoAcceso: r.codigoAcceso,
        mensaje: null
    });
    Store.setModal('mesa_estado');
    vigilarMesa();
}

/** Se une a una mesa ocupada con el código de 4 dígitos. */
function unirseConCodigo() {
    const codigo = document.getElementById('input-codigo-mesa').value.trim();
    const errorMsg = document.getElementById('mesa-error');
    if (!/^[0-9]{4}$/.test(codigo)) {
        mostrarErrorEn(errorMsg, 'Escribe los 4 dígitos del código');
        return;
    }
    unirseAMesa(Store.mesa.codigoQr, codigo)
        .then(entrarALaMesa)
        .catch(error => mostrarErrorEn(errorMsg, error.message));
}

/** Olvida la mesa que ya se cerró. */
function olvidarMesa() {
    Store.guardarMesa(null);
    Store.setModal(null);
}

// Cuenta del cliente

/**
 * Cambia entre ingresar y crear cuenta.
 * @param {Element} boton Pestaña elegida
 */
function cambiarModoDeCuenta(boton) {
    Store.modoCuenta = boton.getAttribute('data-modo-cuenta');
    renderApp();
}

/**
 * Lee un campo sin espacios sobrantes; si no está en pantalla devuelve texto vacío.
 * @param {string} id Identificador del campo
 * @returns {string} Valor escrito
 */
function leerCampo(id) {
    return (document.getElementById(id)?.value || '').trim();
}

/**
 * Reúne lo escrito en el formulario de cuenta.
 * @param {boolean} registro true si se está creando la cuenta
 * @returns {object} Correo y contraseña, y los datos personales en el registro
 */
function leerDatosDeCuenta(registro) {
    const datos = {
        email: leerCampo('cliente-email'),
        password: document.getElementById('cliente-password').value
    };
    if (registro) {
        Object.assign(
            datos,
            {
                nombres: leerCampo('cliente-nombres'),
                apellidos: leerCampo('cliente-apellidos'),
                telefono: leerCampo('cliente-telefono')
            }
        );
    }
    return datos;
}

/**
 * Revisa los datos que solo pide el registro.
 * @param {object} datos Datos del formulario
 * @returns {string|null} Primer error, o null si están bien
 */
function errorDeRegistro(datos) {
    if (datos.nombres.length < 2 || datos.apellidos.length < 2) return 'Escribe tus nombres y apellidos';
    if (!/^3[0-9]{9}$/.test(datos.telefono)) return 'El celular debe tener 10 dígitos y empezar por 3';
    if (datos.password.length < 8) return 'La contraseña debe tener al menos 8 caracteres';
    return null;
}

/**
 * Revisa el formulario de cuenta antes de enviarlo.
 * @param {object} datos Datos del formulario
 * @param {boolean} registro true si se está creando la cuenta
 * @returns {string|null} Primer error, o null si se puede enviar
 */
function errorDeCuenta(datos, registro) {
    const error = registro ? errorDeRegistro(datos) : null;
    if (error) return error;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(datos.email)) return 'El correo no es válido';
    if (!datos.password) return 'Escribe tu contraseña';
    return null;
}

/**
 * Abre la sesión que devuelve el servidor desde el formulario de cuenta.
 * @param {{usuario: object, token: string}} sesion Respuesta del servidor
 * @param {HTMLButtonElement} boton Botón que se envió
 * @param {HTMLElement} errorMsg Párrafo del error
 */
function abrirSesionDeCuenta({ usuario, token }, boton, errorMsg) {
    if (usuario.rol === 'Cliente') {
        rechazarCuentaDeCliente(boton, errorMsg);
        return;
    }
    Store.iniciarSesion(usuario, token);
    if (usuario.rol === 'Cliente') {
        Store.setScreen('cart');
        showGlobalToast(`Hola, ${usuario.nombre}`);
    } else {
        Store.setScreen(ROLES[usuario.rol].inicio);
    }
}

/**
 * Ingresa o registra al cliente con lo escrito en el formulario.
 * @param {HTMLButtonElement} boton Botón de envío
 */
function enviarCuentaDeCliente(boton) {
    const errorMsg = document.getElementById('cliente-error');
    const registro = Store.modoCuenta === 'registro';
    const datos = leerDatosDeCuenta(registro);
    const invalido = errorDeCuenta(datos, registro);
    if (invalido) {
        mostrarErrorEn(errorMsg, invalido);
        return;
    }
    boton.disabled = true;
    (registro ? registrarCliente(datos) : iniciarSesion(datos.email, datos.password))
        .then(sesion => abrirSesionDeCuenta(sesion, boton, errorMsg))
        .catch(error => liberarBotonConError(boton, errorMsg, error.message));
}

// Personal: ingreso, Ventas y Cocina

/**
 * Muestra la respuesta de una acción de Ventas o Cocina y vuelve a pedir los datos.
 * @param {Promise<{mensaje: string}>} peticion Petición ya enviada
 */
function terminarAccionDelPersonal(peticion) {
    peticion
        .then(r => showGlobalToast(r.mensaje))
        .catch(error => showGlobalToast(error.message))
        .finally(cargarDatosPersonal);
}

/**
 * Ventas: aprueba, rechaza, libera, bloquea o desbloquea una mesa.
 * @param {HTMLButtonElement} boton Elemento con data-mesa-accion
 */
function atenderMesa(boton) {
    const numero = Number(boton.getAttribute('data-mesa-numero'));
    const accion = boton.getAttribute('data-mesa-accion');
    const peticion = accion === 'desbloquear'
        ? accionMesa(numero, 'bloquear', { bloquear: false })
        : accionMesa(numero, accion);
    boton.disabled = true;
    terminarAccionDelPersonal(peticion);
}

/**
 * Ventas y Cocina: avanza el estado de un pedido.
 * @param {HTMLButtonElement} boton Elemento con data-pedido-accion
 */
function avanzarPedido(boton) {
    boton.disabled = true;
    terminarAccionDelPersonal(cambiarEstadoPedido(
        Number(boton.getAttribute('data-pedido-id')),
        boton.getAttribute('data-pedido-accion')
    ));
}

/**
 * Inicio de sesión del personal contra el servidor.
 * @param {HTMLButtonElement} boton Botón Ingresar
 */
function ingresarPersonal(boton) {
    const email = document.getElementById('admin-auth-email').value.trim();
    const password = document.getElementById('admin-auth-password').value;
    const errorMsg = document.getElementById('admin-auth-error');
    boton.disabled = true;
    iniciarSesion(email, password)
        .then(({ usuario, token }) => {
            if (usuario.rol === 'Cliente') {
                rechazarCuentaDeCliente(boton, errorMsg);
                return;
            }
            Store.iniciarSesion(usuario, token);
            Store.setScreen(ROLES[usuario.rol].inicio);
        })
        .catch(error => liberarBotonConError(boton, errorMsg, error.message));
}

// Inventario y reportes del Administrador

/** Enciende o apaga el modo eliminar del inventario. */
function alternarModoEliminar() {
    setInventoryDeleteMode(!getInventoryDeleteMode());
    renderApp();
}

/** Vuelve a pedir los productos después de un error de carga. */
function reintentarInventario() {
    Store.inventario.intentado = false;
    Store.notify();
}

/**
 * Abre el formulario con los datos del producto.
 * @param {HTMLElement} boton Elemento con data-edit-product-id
 */
function editarProducto(boton) {
    const producto = Store.inventario.productos.find(p => p.id === boton.dataset.editProductId);
    if (producto) Store.abrirFormularioProducto(producto);
}

/**
 * Elimina el producto sin que el clic llegue a nada más.
 * @param {HTMLElement} boton Elemento con data-delete-product-id
 * @param {Event} e Evento de clic
 */
function eliminarDesdeBoton(boton, e) {
    e.stopPropagation();
    borrarProducto(boton.dataset.deleteProductId);
}

/** Abre o cierra el filtro desplegable de reportes. */
function alternarFiltroDeReportes() {
    toggleReportsDropdown();
    renderApp();
}

/**
 * Aplica el filtro elegido en reportes.
 * @param {Element} boton Opción del desplegable
 */
function elegirFiltroDeReportes(boton) {
    Store.reportsFilter = boton.getAttribute('data-select-report-filter');
    setReportsDropdownOpen(false);
    renderApp();
}

// Modal "¿Cómo lo quieres?"

/**
 * Elige el tipo de arepa o el tamaño de la bebida.
 * @param {Element} boton Elemento con data-set-option
 */
function elegirOpcion(boton) {
    conservarNotaDeCocina();
    Store.setModalOption(boton.getAttribute('data-set-option'), boton.getAttribute('data-value'));
}

/**
 * Pone o quita un adicional del producto.
 * @param {Element} boton Elemento con data-toggle-addon
 */
function alternarAdicional(boton) {
    const addon = boton.getAttribute('data-toggle-addon');
    conservarNotaDeCocina();
    Store.toggleProductAddon(addon);
}

/** Devuelve la cantidad y los adicionales del modal a como estaban. */
function reiniciarCantidad() {
    conservarNotaDeCocina();
    Store.resetProductModalQty();
}

/**
 * Suma o resta unidades en el modal de producto.
 * @param {Element} boton Elemento con data-modal-qty-delta
 */
function cambiarCantidad(boton) {
    const delta = parseInt(boton.getAttribute('data-modal-qty-delta'), 10) || 0;
    conservarNotaDeCocina();
    Store.updateProductModalQty(delta);
}

/** Agrega al carrito el producto personalizado. */
function confirmarAlCarrito() {
    conservarNotaDeCocina();
    const prodName = Store.selectedProduct
        ? (Store.selectedProduct.title || Store.selectedProduct.name)
        : 'Producto';
    Store.confirmAddProductModal();
    showGlobalToast(`¡${prodName} agregado al carrito!`);
}

// Domicilio y envío del pedido

/**
 * Respuesta a "¿Será domicilio?".
 * @param {boolean} esDomicilio true si el pedido va a domicilio
 */
function elegirEntrega(esDomicilio) {
    Store.isDelivery = esDomicilio;
    Store.setModal(esDomicilio ? 'delivery_address' : 'order_invoice');
}

/** Guarda la dirección del domicilio y pasa a la factura. */
function guardarDireccion() {
    const direccion = leerCampo('input-delivery-address');
    if (direccion.length < 5) {
        showGlobalToast('Escribe la dirección completa: calle, número y barrio');
        return;
    }
    Store.deliveryAddress = direccion;
    Store.setModal('order_invoice');
}

/**
 * Vacía el carrito y avisa el número del pedido.
 * @param {{numero: number}} r Respuesta del servidor
 */
function terminarPedidoEnviado(r) {
    Store.cartItems = [];
    Store.setModal(null);
    Store.setScreen('home');
    showGlobalToast(`Pedido ${r.numero} enviado. Ventas lo revisará en un momento.`);
}

/**
 * Explica por qué no se envió el pedido; si la mesa ya no está abierta la marca como cerrada.
 * @param {Error & {estado?: number}} error Error de la petición
 * @param {HTMLButtonElement} boton Botón Enviar pedido
 * @param {HTMLElement} errorMsg Párrafo del error
 */
function mostrarFalloDePedido(error, boton, errorMsg) {
    boton.disabled = false;
    if (error.estado === 403 && Store.mesa) {
        Store.guardarMesa({ ...Store.mesa, estado: 'Cerrada', token: null, mensaje: error.message });
        Store.setModal('mesa_estado');
        return;
    }
    mostrarErrorEn(errorMsg, error.message);
}

/**
 * Envía el pedido del carrito al servidor.
 * @param {HTMLButtonElement} boton Botón Enviar pedido
 */
function enviarPedidoDelCarrito(boton) {
    const nombreInput = document.getElementById('input-customer-name');
    if (nombreInput) Store.customerName = nombreInput.value;
    const errorMsg = document.getElementById('pedido-error');
    const pedido = armarPedido();
    if (pedido.tokenMesa && pedido.nombre.length < 2) {
        mostrarErrorEn(errorMsg, 'Escribe tu nombre para entregarte el pedido');
        return;
    }
    boton.disabled = true;
    enviarPedido(pedido)
        .then(terminarPedidoEnviado)
        .catch(error => mostrarFalloDePedido(error, boton, errorMsg));
}

// Selector y acción de cada clic. Se revisan en este orden y gana el primero que coincida con el elemento
// o con alguno de sus padres, por eso el orden importa: varios selectores pueden coincidir.
const ACCIONES_DE_CLIC = [
    // Navegación
    ['[data-nav]', boton => Store.setScreen(boton.getAttribute('data-nav'))],
    ['[data-action]', ejecutarAccionDeBoton],
    ['#btn-go-admin', irAlAccesoDelPersonal],
    ['[data-select-profile]', boton => Store.setScreen(boton.getAttribute('data-select-profile'))],
    ['[data-admin-dest]', boton => Store.setScreen(boton.getAttribute('data-admin-dest'))],
    ['[data-select-category]', verCategoria],
    // Menú y carrito
    ['[data-add-product-id]', agregarProducto],
    ['.product-card', tarjeta => abrirOpcionesDeProducto(tarjeta.getAttribute('data-product-id'))],
    ['[data-cart-remove]', devolverDelCarrito],
    ['[data-cart-qty-inc]', boton => Store.updateCartQty(boton.getAttribute('data-cart-qty-inc'), 1)],
    ['[data-cart-qty-dec]', boton => Store.updateCartQty(boton.getAttribute('data-cart-qty-dec'), -1)],
    ['#btn-hacer-pedido', hacerPedido],
    // Mesa y cuenta del cliente
    ['#btn-abrir-escaner, [data-abrir-escaner]', () => iniciarEscaner()],
    ['[data-cerrar-escaner]', cerrarModal],
    ['#btn-unirse-mesa', unirseConCodigo],
    ['[data-olvidar-mesa]', olvidarMesa],
    ['[data-modo-cuenta]', cambiarModoDeCuenta],
    ['#btn-cuenta-cliente', enviarCuentaDeCliente],
    // Personal
    ['[data-mesa-accion]', atenderMesa],
    ['[data-pedido-accion]', avanzarPedido],
    ['#btn-admin-auth-submit', ingresarPersonal],
    // Inventario
    ['#btn-inventory-toggle-delete', alternarModoEliminar],
    ['#btn-inventory-retry', reintentarInventario],
    ['#btn-inventory-new-product', () => Store.abrirFormularioProducto()],
    ['[data-edit-product-id]', editarProducto],
    [
        '[data-toggle-product-id]',
        boton => cambiarEstadoDeProducto(boton.dataset.toggleProductId, boton.dataset.activar === 'true')
    ],
    ['[data-delete-product-id]', eliminarDesdeBoton],
    ['[data-set-option]', elegirOpcion],
    ['[data-stock-delta]', boton => ajustarExistencias(boton.dataset.stockId, Number(boton.dataset.stockDelta))],
    // Reportes y roles
    ['#btn-toggle-reports-dropdown', alternarFiltroDeReportes],
    ['[data-select-report-filter]', elegirFiltroDeReportes],
    ['[data-toast]', boton => showGlobalToast(boton.getAttribute('data-toast'))],
    // Ventanas modales: cerrar, opciones del producto, domicilio y envío
    ['[data-modal-close]', cerrarModal],
    ['[data-toggle-addon]', alternarAdicional],
    ['[data-modal-qty-return]', reiniciarCantidad],
    ['[data-modal-qty-delta]', cambiarCantidad],
    ['#btn-modal-confirm-add', confirmarAlCarrito],
    ['#btn-delivery-yes', () => elegirEntrega(true)],
    ['#btn-delivery-no', () => elegirEntrega(false)],
    ['#btn-submit-delivery-address', guardarDireccion],
    ['#btn-enviar-pedido', enviarPedidoDelCarrito]
];

/**
 * Ejecuta la primera acción cuyo selector coincide con el elemento del clic.
 * @param {Event} e Evento de clic
 */
function manejarClic(e) {
    for (const [selector, accion] of ACCIONES_DE_CLIC) {
        const elemento = e.target.closest(selector);
        if (elemento) {
            accion(elemento, e);
            return;
        }
    }
}

// Entrada de texto, formularios y teclado

/**
 * Filtra el menú y devuelve el cursor al buscador, que se acaba de volver a pintar.
 * @param {string} texto Lo escrito en el buscador
 */
function buscarEnElMenu(texto) {
    Store.searchQuery = texto;
    renderApp();
    const newInput = document.getElementById('home-search-input');
    if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(newInput.value.length, newInput.value.length);
    }
}

/**
 * Guarda lo que se escribe: búsqueda del inicio, nota para cocina y nombre en la factura.
 * @param {Event} e Evento de entrada
 */
function manejarEntrada(e) {
    if (e.target.id === 'home-search-input') {
        buscarEnElMenu(e.target.value);
    } else if (e.target.id === 'modal-kitchen-note' && Store.productModal) {
        Store.productModal.note = e.target.value;
    } else if (e.target.id === 'input-customer-name') {
        Store.customerName = e.target.value;
    }
}

/**
 * La vista previa de la imagen sigue a la que se elige en el formulario de producto.
 * @param {Event} e Evento de cambio
 */
function actualizarVistaDeImagen(e) {
    if (e.target.id !== 'pf-imagen') return;
    const vista = document.getElementById('pf-vista');
    if (vista && e.target.value) vista.src = e.target.value;
}

/**
 * Formulario de producto: se envía al servidor, que valida otra vez.
 * @param {Event} e Evento de envío
 */
function enviarFormulario(e) {
    if (e.target.id === 'form-producto') {
        e.preventDefault();
        guardarProducto(e.target);
    }
}

/**
 * Indica si el campo es el correo o la contraseña del ingreso del personal.
 * @param {Element} campo Elemento que recibe la escritura
 * @returns {boolean} true si pertenece al ingreso del personal
 */
function esCampoDeIngreso(campo) {
    return campo.id === 'admin-auth-password' || campo.id === 'admin-auth-email';
}

// Botón que se pulsa al dar Enter según dónde esté el cursor
const BOTONES_DE_ENTER = [
    [esCampoDeIngreso, 'btn-admin-auth-submit'],
    [campo => campo.id === 'input-delivery-address', 'btn-submit-delivery-address'],
    [campo => campo.closest('#form-cuenta-cliente'), 'btn-cuenta-cliente'],
    [campo => campo.id === 'input-codigo-mesa', 'btn-unirse-mesa']
];

/**
 * Envía con la tecla Enter los campos de ingreso, dirección, cuenta y código de mesa.
 * @param {Element} campo Elemento con el cursor
 */
function enviarConEnter(campo) {
    for (const [aplica, idBoton] of BOTONES_DE_ENTER) {
        if (aplica(campo)) document.getElementById(idBoton)?.click();
    }
}

/**
 * Accesos directos de teclado: Escape cierra el modal y Enter envía.
 * @param {KeyboardEvent} e Evento de teclado
 */
function manejarTecla(e) {
    if (e.key === 'Escape' && Store.activeModal) cerrarModal();
    if (e.key === 'Enter') enviarConEnter(e.target);
}

/**
 * Limpia el mensaje de error del ingreso al volver a escribir.
 * @param {Event} e Evento de entrada
 */
function ocultarErrorDeIngreso(e) {
    if (!esCampoDeIngreso(e.target)) return;
    const errorMsg = document.getElementById('admin-auth-error');
    if (errorMsg) errorMsg.classList.add('hidden');
}

/** Conecta una sola vez los eventos de la aplicación. */
function setupEvents() {
    if (eventsInitialized) return;
    const app = document.getElementById('app');
    if (!app) return;
    eventsInitialized = true;

    app.addEventListener('input', manejarEntrada);
    app.addEventListener('change', actualizarVistaDeImagen);
    app.addEventListener('submit', enviarFormulario);
    app.addEventListener('click', manejarClic);
    document.addEventListener('keydown', manejarTecla);
    app.addEventListener('input', ocultarErrorDeIngreso);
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

// El menú del cliente se lee del servidor; sin servidor se queda el catálogo inicial de store.js
async function cargarMenu() {
    try {
        const [lista, categorias] = await Promise.all([listarProductos(), listarCategorias()]);
        Store.products = lista.productos.map(desdeApi);
        Store.categories = categorias.categorias.map(c => c.nombre);
        Store.notify();
    } catch {
        // Servidor apagado: la interfaz sigue mostrando el catálogo inicial
    }
}

// El inventario trae también los productos inhabilitados, las categorías y las imágenes disponibles
async function cargarInventario() {
    Store.inventario.intentado = true;
    Store.inventario.error = null;
    try {
        const [lista, categorias, imagenes] = await Promise.all([
            listarProductosGestion(), listarCategorias(), listarImagenesProducto()
        ]);
        Store.inventario = {
            productos: lista.productos.map(desdeApi),
            categorias: categorias.categorias,
            imagenes: imagenes.imagenes,
            intentado: true,
            cargado: true,
            error: null
        };
    } catch (error) {
        Store.inventario.cargado = false;
        Store.inventario.error = error.message;
    }
    Store.notify();
}

// Cambia en la lista del inventario el producto que el servidor acaba de devolver
function reemplazarEnInventario(producto) {
    const nuevo = desdeApi(producto);
    Store.inventario.productos = Store.inventario.productos.map(p => (p.id === nuevo.id ? nuevo : p));
    Store.notify();
}

async function ajustarExistencias(id, delta) {
    try {
        reemplazarEnInventario((await cambiarStockProducto(Number(id), delta)).producto);
        cargarMenu();
    } catch (error) {
        showGlobalToast(error.message);
    }
}

async function cambiarEstadoDeProducto(id, activar) {
    try {
        reemplazarEnInventario((await cambiarEstadoProducto(Number(id), activar)).producto);
        showGlobalToast(activar ? 'Producto habilitado' : 'Producto inhabilitado');
        cargarMenu();
    } catch (error) {
        showGlobalToast(error.message);
    }
}

async function borrarProducto(id) {
    const producto = Store.inventario.productos.find(p => p.id === id);
    if (!producto || !confirm(`¿Eliminar "${producto.name}"? Esta acción no se puede deshacer.`)) return;
    try {
        await eliminarProducto(Number(id));
        showGlobalToast('Producto eliminado');
        await cargarInventario();
        cargarMenu();
    } catch (error) {
        showGlobalToast(error.message);
    }
}

// Envía el formulario de producto: crea o actualiza, y muestra el error de cada campo si el servidor lo rechaza
async function guardarProducto(formulario) {
    const f = Store.productoForm;
    f.valores = Object.fromEntries(new FormData(formulario));
    f.errores = {};
    f.enviando = true;
    Store.notify();
    try {
        if (f.id) {
            await actualizarProducto(f.id, f.valores);
        } else {
            await crearProducto(f.valores);
        }
        Store.setModal(null);
        showGlobalToast(f.id ? 'Producto actualizado' : 'Producto creado');
        await cargarInventario();
        cargarMenu();
    } catch (error) {
        f.enviando = false;
        f.errores = error.errores || { general: error.message };
        Store.notify();
        document.querySelector('#form-producto [aria-invalid="true"]')?.focus();
    }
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
    cargarMenu();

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
