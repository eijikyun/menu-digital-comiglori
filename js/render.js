import { Store, ROLES } from './store.js';

// Importación de pantallas
import { renderHome } from './screens/home.js';
import { renderCategory } from './screens/category.js';
import { renderSearch } from './screens/search.js';
import { renderCart } from './screens/cart.js';
import { renderAdminAuth } from './screens/adminAuth.js';
import { renderAdminProfiles } from './screens/adminProfiles.js';
import { renderAdminDashboard } from './screens/adminDashboard.js';
import { renderAdminInventory } from './screens/adminInventory.js';
import { renderSales } from './screens/sales.js';
import { renderKitchen } from './screens/kitchen.js';
import { renderAdminReports } from './screens/adminReports.js';
import { renderAdminRoles } from './screens/adminRoles.js';
import { renderClienteAuth } from './screens/clienteAuth.js';

// Componentes globales
import { floatingNav } from './components/floatingNav.js';
import { renderModals } from './components/modals.js';
import { UI } from './components/uiComponents.js';

import { cargarInventario } from './manejadores/productos.js';
import { cargarReportes } from './manejadores/inventarioReportes.js';
import { vigilarPantallaPersonal } from './manejadores/personal.js';

// Pantalla que arma cada valor de Store.currentScreen
const PANTALLAS = {
    home: renderHome,
    category: renderCategory,
    search: renderSearch,
    cart: renderCart,
    admin_auth: renderAdminAuth,
    admin_profiles: renderAdminProfiles,
    admin_dashboard: renderAdminDashboard,
    admin_inventory: armarInventario,
    sales: renderSales,
    kitchen: renderKitchen,
    admin_reports: armarReportes,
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

/**
 * Pide las ventas la primera vez que se entra a reportes y arma la pantalla.
 * @returns {string} HTML de los reportes
 */
function armarReportes() {
    if (!Store.reportes.intentado) cargarReportes();
    return renderAdminReports();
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
export function renderApp() {
    const app = document.getElementById('app');
    if (!app) return;

    aplicarPermisosDePantalla();

    // El inventario y los reportes se vuelven a pedir al servidor cada vez que se entra a la pantalla
    if (Store.currentScreen !== 'admin_inventory') Store.inventario.intentado = false;
    if (Store.currentScreen !== 'admin_reports') Store.reportes.intentado = false;

    // Renderizar la pantalla según el estado actual; un nombre desconocido muestra el inicio
    const armar = Object.hasOwn(PANTALLAS, Store.currentScreen) ? PANTALLAS[Store.currentScreen] : renderHome;
    const screenHtml = armar();

    // Barra de navegación flotante
    const isShoppingScreen = ['home', 'category'].includes(Store.currentScreen);
    const navHtml = isShoppingScreen ? floatingNav('home', Store.cartItems.length) + UI.BotonEscanear() : '';

    // Modales y ventanas emergentes
    const modalsHtml = renderModals();

    // Ensamblaje final en el DOM; una ventana larga se queda donde la persona la estaba leyendo
    const desplazado = app.querySelector('[data-conserva-scroll]')?.scrollTop;
    app.innerHTML = `${screenHtml}${navHtml}${modalsHtml}`;
    const ventana = app.querySelector('[data-conserva-scroll]');
    if (ventana && desplazado) ventana.scrollTop = desplazado;
    vigilarPantallaPersonal();
}
