// Store global y datos del estado de la aplicación

// Formato de precio en pesos colombianos
export const precioCOP = (v) => `${Number(v).toLocaleString('en-US')}-COP`;

// Escapa texto escrito por el usuario antes de insertarlo en el HTML
export const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const STOCK_CRITICO = 5;

// Dirección del servidor del Menú Digital
export const API_URL = 'http://localhost:3000/api/v1';

// Pantalla inicial y pantallas permitidas de cada rol del personal
export const ROLES = {
    Administrador: { inicio: 'admin_profiles', pantallas: ['admin_profiles', 'admin_dashboard', 'admin_inventory', 'admin_reports', 'admin_roles', 'sales', 'kitchen'] },
    Ventas: { inicio: 'sales', pantallas: ['sales'] },
    Cocina: { inicio: 'kitchen', pantallas: ['kitchen'] }
};

// Catálogo inicial de productos
export const INITIAL_PRODUCTS = [
    { id: '1', name: 'Arepa con carne', title: 'Arepa con carne', category: 'Arepas', subcategory: 'Rellenas', price: 5000, priceStr: precioCOP(5000), image: './assets/productos/arepa-carne.jpg', stock: 3, tipo: 'arepa', popular: true,
        description: 'Arepa de maíz asada rellena de carne desmechada, queso costeño y salsa de la casa.' },
    { id: '2', name: 'Arepa con queso', title: 'Arepa con queso', category: 'Arepas', subcategory: 'Rellenas', price: 3000, priceStr: precioCOP(3000), image: './assets/productos/arepa-queso.jpg', stock: 18, tipo: 'arepa', popular: true,
        description: 'Arepa asada rellena de queso mozzarella derretido y mantequilla.' },
    { id: '3', name: 'Arepa con pollo', title: 'Arepa con pollo', category: 'Arepas', subcategory: 'Rellenas', price: 5000, priceStr: precioCOP(5000), image: './assets/productos/arepa-pollo.jpg', stock: 12, tipo: 'arepa', popular: true,
        description: 'Arepa rellena de pollo desmechado en salsa criolla con ensalada fresca.' },
    { id: '4', name: 'Arepa trifásica', title: 'Arepa trifásica', category: 'Arepas', subcategory: 'Rellenas', price: 6000, priceStr: precioCOP(6000), image: './assets/productos/arepa-pollo.jpg', stock: 9, tipo: 'arepa', popular: false,
        description: 'Arepa con carne, pollo y queso para los de buen apetito.' },
    { id: '5', name: 'Simple', title: 'Simple', category: 'Arepas', subcategory: 'Sin relleno', price: 500, priceStr: precioCOP(500), image: './assets/productos/arepa-simple.jpg', stock: 40, tipo: 'simple', popular: false,
        description: 'Tradicional arepa de maíz blanco asada al punto.' },
    { id: '6', name: 'Aliñada', title: 'Aliñada', category: 'Arepas', subcategory: 'Sin relleno', price: 1300, priceStr: precioCOP(1300), image: './assets/productos/arepa-alinada.jpg', stock: 24, tipo: 'simple', popular: false,
        description: 'Arepa asada con aliños tradicionales y queso campesino.' },
    { id: '7', name: 'Jugo Hit', title: 'Jugo Hit', category: 'Bebidas', subcategory: 'Frías', price: 1000, priceStr: precioCOP(1000), image: './assets/productos/jugo-hit.jpg', stock: 30, tipo: 'simple', popular: false,
        description: 'Jugo Hit personal bien frío.' },
    { id: '8', name: 'Jugo natural', title: 'Jugo natural', category: 'Bebidas', subcategory: 'Frías', price: 3000, priceStr: precioCOP(3000), image: './assets/productos/jugo-natural.jpg', stock: 15, tipo: 'bebida', popular: false,
        description: 'Jugo de fruta natural preparado al momento.' },
    { id: '9', name: 'Café negro', title: 'Café negro', category: 'Bebidas', subcategory: 'Calientes', price: 700, priceStr: precioCOP(700), image: './assets/productos/cafe-negro.jpg', stock: 60, tipo: 'bebida', popular: true,
        description: 'Café 100% colombiano recién colado.' },
    { id: '10', name: 'Café con leche', title: 'Café con leche', category: 'Bebidas', subcategory: 'Calientes', price: 1000, priceStr: precioCOP(1000), image: './assets/productos/cafe-leche.jpg', stock: 45, tipo: 'bebida', popular: false,
        description: 'Café colombiano con leche espumada.' },
    { id: '11', name: 'Chocolate', title: 'Chocolate', category: 'Bebidas', subcategory: 'Calientes', price: 1700, priceStr: precioCOP(1700), image: './assets/productos/chocolate.jpg', stock: 35, tipo: 'bebida', popular: true,
        description: 'Chocolate caliente espumoso preparado con leche.' },
    { id: '12', name: 'Empanada criolla', title: 'Empanada criolla', category: 'Fritos', subcategory: 'Empanadas', price: 2500, priceStr: precioCOP(2500), image: './assets/img_empanada.jpg', stock: 20, tipo: 'simple', popular: false,
        description: 'Empanada frita rellena de carne, papa criolla y guiso.' },
    { id: '13', name: 'Empanada de pollo', title: 'Empanada de pollo', category: 'Fritos', subcategory: 'Empanadas', price: 2500, priceStr: precioCOP(2500), image: './assets/img_empanada.jpg', stock: 20, tipo: 'simple', popular: false,
        description: 'Empanada dorada rellena de pollo y finas hierbas.' },
];

// Fotos de las categorías
export const CATEGORY_IMAGES = { Arepas: './assets/productos/cat-arepas.jpg', Bebidas: './assets/productos/cat-bebidas.jpg', Fritos: './assets/productos/cat-fritos.jpg' };

export const CATEGORIES = ['Arepas', 'Bebidas', 'Fritos'];

// Objeto Store Principal
export const Store = {
    // Pantalla actual activa en la aplicación
    currentScreen: 'home',
    // Categoría seleccionada actualmente para la vista de categorías
    selectedCategory: 'Arepas',
    // Producto actualmente seleccionado para abrir opciones
    selectedProduct: INITIAL_PRODUCTS[0],
    // Modal activo
    activeModal: null,
    // Datos del flujo de pedidos
    deliveryAddress: '',
    customerName: '',
    isDelivery: true,
    searchQuery: '',
    // Usuario del personal con la sesión abierta: nombre y rol
    sesion: null,

    // Lista dinámica de categorías
    categories: ['Arepas', 'Bebidas', 'Fritos'],

    // Estado del formulario de "Nuevo Producto"
    newProductForm: {
        category: 'Arepas',
        name: '',
        price: '',
        image: './assets/productos/arepa-queso.jpg',
        iconLabel: 'Icono',
        addons: [],
        includeDropdown: false,
        showCategoryDropdown: false,
        showIconPicker: false
    },

    // Estado del modal de personalización de producto
    productModal: {
        quantity: 1,
        addons: {
            queso: false,
            tocineta: false
        },
        note: ''
    },

    // Catálogo activo de productos
    products: [...INITIAL_PRODUCTS],

    // Elementos en el carrito de compras
    cartItems: [
        {
            id: 'c1',
            title: 'Arepa con queso',
            price: 3000,
            priceStr: '3,000-COP',
            qty: 1,
            tag: null,
            details: 'Sin detalles del usuario',
            image: './assets/productos/arepa-queso.jpg'
        },
        {
            id: 'c2',
            title: 'Arepa con pollo',
            price: 5500,
            priceStr: '5,500-COP',
            qty: 1,
            tag: '+Queso',
            details: 'Sin detalles del usuario',
            image: './assets/productos/arepa-pollo.jpg'
        },
        {
            id: 'c3',
            title: 'Chocolate',
            price: 1700,
            priceStr: '1,700-COP',
            qty: 1,
            tag: 'Mediano',
            details: 'Sin azúcar por favor.',
            image: './assets/productos/chocolate.jpg'
        }
    ],

    // Cola de pedidos en Cocina
    kitchenOrders: [
        {
            id: 'k1',
            title: 'Arepa con pollo',
            time: '3:50pm',
            image: './assets/productos/arepa-pollo.jpg'
        },
        {
            id: 'k2',
            title: 'Arepa con queso',
            time: '4:00pm',
            image: './assets/productos/arepa-queso.jpg'
        },
        {
            id: 'k3',
            title: 'Empanada',
            time: '4:15pm',
            image: './assets/img_empanada.jpg'
        }
    ],

    // Cola de órdenes en Ventas
    salesOrders: [
        {
            id: 's1',
            title: 'Arepa con pollo',
            client: 'Alma marce',
            time: '3:50pm',
            addon: 'Queso extra',
            delivery: 'Sin envío',
            image: './assets/productos/arepa-pollo.jpg'
        },
        {
            id: 's2',
            title: 'Arepa con queso',
            client: 'Carlos Ruiz',
            time: '4:05pm',
            addon: 'Carne extra',
            delivery: 'Con envío',
            image: './assets/productos/arepa-queso.jpg'
        }
    ],

    // Datos estadísticos para la pantalla de Reportes
    reportsFilter: 'Mes',
    reportsStats: {
        'Día': {
            total: '300,000-COP',
            units: '67 productos vendidos',
            topProduct: 'Arepa con queso',
            topUnits: '12 unidades'
        },
        'Semana': {
            total: '1,200,000-COP',
            units: '142 productos vendidos',
            topProduct: 'Arepa con pollo',
            topUnits: '28 unidades'
        },
        'Mes': {
            total: '3,000,000-COP',
            units: '345 productos vendidos',
            topProduct: 'Arepa con queso',
            topUnits: '45 unidades'
        },
        'Año': {
            total: '36,000,000-COP',
            units: '4,120 productos vendidos',
            topProduct: 'Arepa con queso',
            topUnits: '540 unidades'
        }
    },

    // Sistema de Suscripción Reactiva
    listeners: [],
    subscribe(fn) {
        this.listeners.push(fn);
    },
    notify() {
        this.listeners.forEach(fn => fn());
    },

    // Métodos de Cambio de Estado
    // Cambiar la pantalla activa y reiniciar el scroll superior
    setScreen(screen) {
        this.currentScreen = screen;
        this.notify();
        window.scrollTo({ top: 0, behavior: 'instant' });
    },

    // Guardar la sesión que devuelve el servidor al iniciar sesión
    iniciarSesion(usuario, token) {
        this.sesion = usuario;
        try {
            sessionStorage.setItem('comiglori_sesion', JSON.stringify({ usuario, token }));
        } catch {
            // Sin almacenamiento la sesión dura hasta recargar la página
        }
    },

    // Borrar la sesión al salir
    cerrarSesion() {
        this.sesion = null;
        try {
            sessionStorage.removeItem('comiglori_sesion');
        } catch {
            // Nada que borrar
        }
    },

    // Recuperar la sesión guardada al recargar la página
    cargarSesion() {
        try {
            const guardada = JSON.parse(sessionStorage.getItem('comiglori_sesion'));
            if (guardada) this.sesion = guardada.usuario;
        } catch {
            this.sesion = null;
        }
    },

    // Abrir o cerrar modal
    setModal(modalName) {
        this.activeModal = modalName;
        if (modalName === 'new_product') {
            if (!this.newProductForm.category && this.categories.length > 0) {
                this.newProductForm.category = this.categories[0];
            }
            this.newProductForm.showCategoryDropdown = false;
            this.newProductForm.showIconPicker = false;
        }
        this.notify();
    },

    // Reiniciar valores del formulario de nuevo producto
    resetNewProductForm() {
        this.newProductForm = {
            category: this.categories[0] || 'Arepas',
            name: '',
            price: '',
            image: './assets/productos/arepa-queso.jpg',
            iconLabel: 'Icono',
            addons: [],
            includeDropdown: false,
            showCategoryDropdown: false,
            showIconPicker: false
        };
        this.notify();
    },

    // Agregar una nueva categoría a la lista
    addCategory(catName) {
        const trimmed = (catName || '').trim();
        if (trimmed && !this.categories.some(c => c.toLowerCase() === trimmed.toLowerCase())) {
            this.categories.push(trimmed);
            this.newProductForm.category = trimmed;
            this.notify();
        }
    },

    // Eliminar una categoría
    removeCategory(catName) {
        if (this.categories.length <= 1) return;
        this.categories = this.categories.filter(c => c.toLowerCase() !== catName.toLowerCase());
        if (this.newProductForm.category.toLowerCase() === catName.toLowerCase()) {
            this.newProductForm.category = this.categories[0] || 'Arepas';
        }
        this.notify();
    },

    // Renombrar una categoría existente
    renameCategory(oldName, newName) {
        const trimmed = (newName || '').trim();
        if (!trimmed) return;
        this.categories = this.categories.map(c => c.toLowerCase() === oldName.toLowerCase() ? trimmed : c);
        this.products.forEach(p => {
            if (p.category.toLowerCase() === oldName.toLowerCase()) {
                p.category = trimmed;
            }
        });
        if (this.newProductForm.category.toLowerCase() === oldName.toLowerCase()) {
            this.newProductForm.category = trimmed;
        }
        this.notify();
    },

    // Abrir el modal de opciones de un producto
    openProductModal(product) {
        this.selectedProduct = product;
        this.productModal = {
            quantity: 1,
            addons: { queso: false, carne: false }, tipo: 'Aliñada', tamano: 'Mediano',
            note: ''
        };
        this.setModal('product_options');
    },

    // Alternar adicional de producto
    toggleProductAddon(addon) {
        if (!this.productModal) {
            this.productModal = { quantity: 1, addons: { queso: false, carne: false }, tipo: 'Aliñada', tamano: 'Mediano', note: '' };
        }
        if (this.productModal.addons[addon] !== undefined) {
            this.productModal.addons[addon] = !this.productModal.addons[addon];
            this.notify();
        }
    },

    // Incrementar o decrementar la cantidad en el modal de producto
    updateProductModalQty(delta) {
        if (!this.productModal) {
            this.productModal = { quantity: 1, addons: { queso: false, carne: false }, tipo: 'Aliñada', tamano: 'Mediano', note: '' };
        }
        this.productModal.quantity = Math.max(1, this.productModal.quantity + delta);
        this.notify();
    },

    // Reiniciar la cantidad y adicionales en el modal
    resetProductModalQty() {
        if (!this.productModal) {
            this.productModal = { quantity: 1, addons: { queso: false, carne: false }, tipo: 'Aliñada', tamano: 'Mediano', note: '' };
        }
        this.productModal.quantity = 1;
        this.productModal.addons = { queso: false, tocineta: false };
        this.notify();
    },

    // Opciones de "¿Cómo lo quieres?" según el tipo de producto
    TIPOS_AREPA: [{ nombre: 'Aliñada', ajuste: 0 }, { nombre: 'Simple', ajuste: -200 }],
    ANADIDOS: [{ clave: 'carne', nombre: 'Carne extra', precio: 1000, etiqueta: '+Carne' }, { clave: 'queso', nombre: 'Queso extra', precio: 500, etiqueta: '+Queso' }],
    TAMANOS: [{ nombre: 'Pequeño', ajuste: -300 }, { nombre: 'Mediano', ajuste: 0 }, { nombre: 'Grande', ajuste: 500 }],

    // Precio unitario y etiquetas del producto con las opciones elegidas
    calcularOpciones(p = this.selectedProduct, m = this.productModal) {
        let precio = p.price; const etiquetas = [];
        if (p.tipo === 'arepa') {
            const t = this.TIPOS_AREPA.find(x => x.nombre === m.tipo) || this.TIPOS_AREPA[0];
            precio += t.ajuste; if (t.ajuste) etiquetas.push(t.nombre);
            this.ANADIDOS.forEach(a => { if (m.addons[a.clave]) { precio += a.precio; etiquetas.push(a.etiqueta); } });
        } else if (p.tipo === 'bebida') {
            const t = this.TAMANOS.find(x => x.nombre === m.tamano) || this.TAMANOS[1];
            precio += t.ajuste; etiquetas.push(t.nombre);
        }
        return { precio, etiquetas };
    },

    setModalOption(campo, valor) {
        if (!this.productModal) return;
        this.productModal[campo] = valor;
        this.notify();
    },

    // Confirmar y agregar producto personalizado al carrito
    confirmAddProductModal() {
        const p = this.selectedProduct;
        if (!p) return;
        const m = this.productModal;
        const { precio, etiquetas } = this.calcularOpciones(p, m);
        const details = (m.note && m.note.trim()) ? m.note.trim() : 'Sin detalles del usuario';
        this.cartItems.push({
            id: 'c_' + Date.now(),
            title: p.title || p.name,
            price: precio,
            priceStr: precioCOP(precio),
            qty: m.quantity,
            tag: etiquetas.join(' ') || null,
            details,
            image: p.image
        });
        this.setModal(null);
    },

    // Modificar cantidad de un artículo en el carrito
    updateCartQty(id, delta) {
        const item = this.cartItems.find(i => i.id === id);
        if (item) {
            item.qty += delta;
            if (item.qty <= 0) {
                this.cartItems = this.cartItems.filter(i => i.id !== id);
            }
            this.notify();
        }
    },

    // Eliminar un producto del carrito
    removeCartItem(id) {
        this.cartItems = this.cartItems.filter(i => i.id !== id);
        this.notify();
    },

    // Aviso superpuesto de gestión
    avisoGestion: null,
    mostrarAviso(tipo) {
        this.avisoGestion = tipo;
        this.notify();
        clearTimeout(this._avisoTimer);
        this._avisoTimer = setTimeout(() => { this.avisoGestion = null; this.notify(); }, 1800);
    },

    // Registrar el pedido del cliente: llega a Ventas como pendiente
    registrarPedido(cliente, conDomicilio) {
        const hora = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/\s/g, '').toLowerCase();
        this.cartItems.forEach((item, i) => {
            this.salesOrders.push({
                id: 's_' + Date.now() + '_' + i,
                title: item.title,
                client: cliente || 'Cliente',
                time: hora,
                addon: item.tag || (item.details !== 'Sin detalles del usuario' ? item.details : 'Sin adiciones'),
                delivery: conDomicilio ? 'Con envío' : 'Sin envío',
                image: item.image
            });
        });
    },

    // Marcar orden completada en Cocina
    markKitchenOrderDone() {
        if (this.kitchenOrders.length > 0) {
            this.kitchenOrders.shift();
            this.mostrarAviso('realizado');
        }
    },

    // Ventas: aceptar envía el pedido a la cola de cocina; rechazar lo
    handleSalesAction(id, aceptar = true) {
        const pedido = this.salesOrders.find(o => o.id === id);
        this.salesOrders = this.salesOrders.filter(o => o.id !== id);
        if (pedido && aceptar) {
            this.kitchenOrders.push({ id: 'k_' + id, title: pedido.title, time: pedido.time, image: pedido.image });
        }
        this.mostrarAviso(aceptar ? 'agregado' : 'cancelado');
    },

    // Inventario: sumar o restar existencias
    ajustarStock(id, delta) {
        const p = this.products.find(x => x.id === id);
        if (p) { p.stock = Math.max(0, (p.stock || 0) + delta); this.notify(); }
    }
};

// Botón de regreso de ventas y cocina: el administrador vuelve a perfiles y los demás cierran sesión
export function salidaDelPersonal() {
    return Store.sesion && Store.sesion.rol === 'Administrador'
        ? { backAction: 'back-to-profiles', backLabel: 'Volver a perfiles' }
        : { backAction: 'logout', backLabel: 'Cerrar sesión' };
}
