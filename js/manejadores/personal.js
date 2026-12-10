import { Store, ROLES, esc, precioCOP } from '../store.js';
import {
    iniciarSesion, listarMesas, accionMesa, listarPedidos, cambiarEstadoPedido, confirmarPago
} from '../api.js';
import { liberarBotonConError, showGlobalToast, mostrarAvisoGrande } from './comunes.js';

// Personal: ingreso, Ventas y Cocina

/**
 * El formulario del personal no admite cuentas de cliente.
 * @param {HTMLButtonElement} boton Botón que se había deshabilitado
 * @param {HTMLElement} errorMsg Párrafo del error
 */
function rechazarCuentaDeCliente(boton, errorMsg) {
    liberarBotonConError(boton, errorMsg, 'Esta es una cuenta de cliente. Para pedir usa el carrito.');
}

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
export function atenderMesa(boton) {
    const numero = Number(boton.getAttribute('data-mesa-numero'));
    const accion = boton.getAttribute('data-mesa-accion');
    const peticion = accion === 'desbloquear'
        ? accionMesa(numero, 'bloquear', { bloquear: false })
        : accionMesa(numero, accion);
    boton.disabled = true;
    terminarAccionDelPersonal(peticion);
}

/**
 * Cómo se nombra el destino de un pedido en un aviso.
 * @param {object} pedido Pedido
 * @returns {string} "Mesa 3", "domicilio" o "para recoger"
 */
function destinoDelPedido(pedido) {
    if (pedido.tipo_pedido === 'Mesa') return `Mesa ${pedido.mesa}`;
    return pedido.tipo_pedido === 'Domicilio' ? 'domicilio' : 'para recoger';
}

// Aviso grande de cada acción sobre un pedido: tipo, título y detalles
const AVISOS_DE_PEDIDO = {
    aceptar: p => [
        'cocina',
        'Producto agregado a la cola de cocina',
        [`Pedido ${p.id_pedido}, ${destinoDelPedido(p)}, ${p.nombre_cliente}`]
    ],
    rechazar: p => [
        'no',
        'Pedido rechazado',
        [`Pedido ${p.id_pedido}, ${destinoDelPedido(p)}, ${p.nombre_cliente}`]
    ],
    listo: p => [
        'ok',
        'Producto realizado',
        [
            `Pedido ${p.id_pedido}, ${destinoDelPedido(p)}, ${p.lineas[0].nombre_producto}`,
            'Continúe con el siguiente producto en la cola'
        ]
    ]
};

const METODOS_DE_PAGO = ['Efectivo', 'Tarjeta', 'Transferencia', 'Nequi'];

/**
 * Crea la ventana oscura que cubre la pantalla, con su tarjeta al centro.
 * @param {string} id Identificador de la ventana
 * @param {string} contenido HTML de la tarjeta
 * @returns {HTMLDivElement} La ventana ya agregada a la página
 */
function abrirVentana(id, contenido) {
    document.getElementById(id)?.remove();
    const ventana = document.createElement('div');
    ventana.id = id;
    ventana.setAttribute('role', 'dialog');
    ventana.setAttribute('aria-modal', 'true');
    ventana.className = 'fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4';
    ventana.innerHTML = `
        <section class="w-full max-w-[440px] bg-[#F2EDEC] rounded-[40px] border-[3px] border-black px-7 py-7
            shadow-2xl flex flex-col gap-3 text-black font-poppins">${contenido}</section>`;
    document.body.appendChild(ventana);
    return ventana;
}

/**
 * Pasa el valor recibido escrito por Ventas a centavos.
 * @param {string} texto Valor escrito, por ejemplo 10000 o 10000.50
 * @returns {number|null} Centavos, o null si no es un valor válido
 */
function leerCentavos(texto) {
    const partes = /^([0-9]{1,8})(?:\.([0-9]{1,2}))?$/.exec(String(texto).trim());
    return partes ? Number(partes[1]) * 100 + Number((partes[2] ?? '0').padEnd(2, '0')) : null;
}

/**
 * V06: Ventas elige el método de pago y, en efectivo, escribe lo que recibió. Después nace el comprobante.
 * @param {object} pedido Pedido pendiente de la lista de Ventas
 */
function abrirConfirmarPago(pedido) {
    const totalCentavos = Math.round(Number(pedido.total) * 100);
    const metodos = METODOS_DE_PAGO.map((m, i) => `
        <label class="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="metodo-pago" value="${m}" ${i === 0 ? 'checked' : ''}
                class="w-5 h-5 accent-[#EE5622]" />${m}</label>`).join('');
    const ventana = abrirVentana('confirmar-pago', `
        <h2 class="font-bagel text-[28px] leading-tight text-center">Confirmar pago</h2>
        <p class="text-center">Pedido ${pedido.id_pedido}, ${esc(destinoDelPedido(pedido))}, ${esc(pedido.nombre_cliente)}</p>
        <p class="text-center font-bold text-[20px]">Total: ${precioCOP(pedido.total)}</p>
        <fieldset class="grid grid-cols-2 gap-2"><legend class="font-bold mb-1">Método de pago</legend>${metodos}</fieldset>
        <label data-pago-efectivo class="flex flex-col gap-1 font-bold">Recibido
            <input type="text" inputmode="decimal" data-pago-recibido autocomplete="off"
                class="border-2 border-black rounded-full px-4 py-2 font-normal" /></label>
        <p data-pago-cambio class="font-bold" aria-live="polite"></p>
        <p data-pago-error class="text-[#B23A12] text-[14px]" role="alert"></p>
        <button type="button" data-pago-confirmar class="bg-[#EE5622] text-white font-bold rounded-full py-3
            border-2 border-black">Confirmar pago y generar comprobante</button>
        <button type="button" data-pago-cancelar class="underline">Cancelar</button>`);
    const recibido = ventana.querySelector('[data-pago-recibido]');
    const cambio = ventana.querySelector('[data-pago-cambio]');
    const error = ventana.querySelector('[data-pago-error]');
    const metodoElegido = () => ventana.querySelector('input[name="metodo-pago"]:checked').value;
    const actualizar = () => {
        const efectivo = metodoElegido() === 'Efectivo';
        ventana.querySelector('[data-pago-efectivo]').hidden = !efectivo;
        const centavos = leerCentavos(recibido.value);
        cambio.textContent = efectivo && centavos !== null && centavos >= totalCentavos
            ? `Cambio: ${precioCOP((centavos - totalCentavos) / 100)}` : '';
    };
    ventana.addEventListener('change', actualizar);
    recibido.addEventListener('input', actualizar);
    ventana.querySelector('[data-pago-cancelar]').addEventListener('click', () => ventana.remove());
    ventana.querySelector('[data-pago-confirmar]').addEventListener('click', e => {
        const metodoPago = metodoElegido();
        const pago = metodoPago === 'Efectivo' ? { metodoPago, valorRecibido: recibido.value.trim() } : { metodoPago };
        e.currentTarget.disabled = true;
        confirmarPago(pedido.id_pedido, pago)
            .then(r => {
                ventana.remove();
                mostrarComprobante(r.comprobante);
            })
            .catch(err => {
                error.textContent = err.message;
                e.currentTarget.disabled = false;
            });
    });
    actualizar();
    recibido.focus();
}

/**
 * V07: comprobante de venta que nace al confirmar el pago. Enviar a cocina cierra la ventana.
 * @param {object} c Comprobante que devolvió el servidor
 */
function mostrarComprobante(c) {
    const fecha = new Date(c.fecha).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' });
    const destino = destinoDelPedido({ tipo_pedido: c.pedido.tipo, mesa: c.pedido.mesa });
    const lineas = c.pedido.lineas.map(l => `
        <li class="flex justify-between gap-3"><span>${l.cantidad} x ${esc(l.producto)}${l.opciones
            ? ` (${esc(l.opciones)})` : ''}</span><span>${precioCOP(l.subtotal)}</span></li>`).join('');
    const efectivo = c.valorRecibido === null ? '' : `
        <p class="flex justify-between"><span>Efectivo recibido</span><span>${precioCOP(c.valorRecibido)}</span></p>
        <p class="flex justify-between"><span>Cambio</span><span>${precioCOP(c.cambio)}</span></p>`;
    const ventana = abrirVentana('comprobante-venta', `
        <h2 class="font-bagel text-[28px] leading-tight text-center">Comiglori</h2>
        <p class="text-center font-bold">Comprobante de venta ${esc(c.numero)}</p>
        <p>Fecha: ${esc(fecha)}</p>
        <p>Cliente: ${esc(c.pedido.cliente)}</p>
        <p>Atendió: ${esc(c.atendio ?? 'Ventas')}</p>
        <p>Tipo: ${esc(destino)}, pago con ${esc(c.metodoPago)}</p>
        <ul class="flex flex-col gap-1 border-y-2 border-black py-2">${lineas}
            <li class="flex justify-between"><span>Envío</span><span>${precioCOP(c.pedido.costoEnvio)}</span></li></ul>
        <p class="flex justify-between font-bold text-[20px]"><span>TOTAL</span><span>${precioCOP(c.total)}</span></p>
        ${efectivo}
        <p class="text-[12px] text-center">Documento de control interno. No es factura electrónica.</p>
        <div class="flex gap-2">
            <button type="button" data-comprobante-imprimir class="flex-1 rounded-full py-3 border-2 border-black
                font-bold">Imprimir</button>
            <button type="button" data-comprobante-cocina class="flex-1 bg-[#EE5622] text-white rounded-full py-3
                border-2 border-black font-bold">Enviar a cocina</button>
        </div>`);
    ventana.querySelector('[data-comprobante-imprimir]').addEventListener('click', () => window.print());
    ventana.querySelector('[data-comprobante-cocina]').addEventListener('click', () => {
        ventana.remove();
        mostrarAvisoGrande('cocina', 'Producto agregado a la cola de cocina', [
            `Pedido ${c.pedido.numero}, ${destino}, ${c.pedido.cliente}`
        ]);
        cargarDatosPersonal();
    });
}

/**
 * Ventas y Cocina: avanza el estado de un pedido.
 * @param {HTMLButtonElement} boton Elemento con data-pedido-accion
 */
export function avanzarPedido(boton) {
    boton.disabled = true;
    const id = Number(boton.getAttribute('data-pedido-id'));
    const accion = boton.getAttribute('data-pedido-accion');
    // El pedido se busca antes de la petición, porque después ya salió de la lista
    const pedido = Store.personal.pedidos.find(p => p.id_pedido === id);
    if (accion === 'aceptar' && pedido) {
        boton.disabled = false;
        abrirConfirmarPago(pedido);
        return;
    }
    const peticion = cambiarEstadoPedido(id, accion);
    if (!pedido || !Object.hasOwn(AVISOS_DE_PEDIDO, accion)) {
        terminarAccionDelPersonal(peticion);
        return;
    }
    peticion
        .then(() => mostrarAvisoGrande(...AVISOS_DE_PEDIDO[accion](pedido)))
        .catch(error => showGlobalToast(error.message))
        .finally(cargarDatosPersonal);
}

/**
 * Ventas: cambia entre pedidos por aceptar, mesas y listos.
 * @param {Element} boton Botón con data-ventas-pestana
 */
export function elegirPestanaDeVentas(boton) {
    Store.pestanaVentas = boton.getAttribute('data-ventas-pestana');
    Store.notify();
}

/**
 * Cocina: deja como actual el pedido que se tocó en la cola.
 * @param {Element} tarjeta Tarjeta con data-pedido-elegir
 */
export function elegirPedidoDeCocina(tarjeta) {
    Store.pedidoDeCocina = Number(tarjeta.getAttribute('data-pedido-elegir'));
    Store.notify();
}

/**
 * Inicio de sesión del personal contra el servidor.
 * @param {HTMLButtonElement} boton Botón Ingresar
 */
export function ingresarPersonal(boton) {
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
export function vigilarPantallaPersonal() {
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
