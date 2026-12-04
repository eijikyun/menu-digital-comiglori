import { Store, desdeApi } from '../store.js';
import {
    listarProductos, listarProductosGestion, listarCategorias, listarImagenesProducto, crearProducto,
    actualizarProducto, cambiarStockProducto, cambiarEstadoProducto, eliminarProducto
} from '../api.js';
import { showGlobalToast } from './comunes.js';

// El menú del cliente se lee del servidor; sin servidor se queda el catálogo inicial de store.js
export async function cargarMenu() {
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
export async function cargarInventario() {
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

export async function ajustarExistencias(id, delta) {
    try {
        reemplazarEnInventario((await cambiarStockProducto(Number(id), delta)).producto);
        cargarMenu();
    } catch (error) {
        showGlobalToast(error.message);
    }
}

export async function cambiarEstadoDeProducto(id, activar) {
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
export async function guardarProducto(formulario) {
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

/** Vuelve a pedir los productos después de un error de carga. */
export function reintentarInventario() {
    Store.inventario.intentado = false;
    Store.notify();
}

/**
 * Abre el formulario con los datos del producto.
 * @param {HTMLElement} boton Elemento con data-edit-product-id
 */
export function editarProducto(boton) {
    const producto = Store.inventario.productos.find(p => p.id === boton.dataset.editProductId);
    if (producto) Store.abrirFormularioProducto(producto);
}

/**
 * Elimina el producto sin que el clic llegue a nada más.
 * @param {HTMLElement} boton Elemento con data-delete-product-id
 * @param {Event} e Evento de clic
 */
export function eliminarDesdeBoton(boton, e) {
    e.stopPropagation();
    borrarProducto(boton.dataset.deleteProductId);
}

/**
 * La vista previa de la imagen sigue a la que se elige en el formulario de producto.
 * @param {Event} e Evento de cambio
 */
export function actualizarVistaDeImagen(e) {
    if (e.target.id !== 'pf-imagen') return;
    const vista = document.getElementById('pf-vista');
    if (vista && e.target.value) vista.src = e.target.value;
}
