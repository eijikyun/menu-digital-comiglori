import { Store } from '../store.js';
import { solicitarMesa, consultarAtencion, unirseAMesa } from '../api.js';
import { mostrarErrorEn, showGlobalToast } from './comunes.js';

// Mesa por QR: solicitud, espera de aprobación, unirse con código y vigilancia del estado

const CODIGO_QR = /^[a-f0-9]{12}$/;
let lectorQr = null;
let vigilanciaMesa = null;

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
export function unirseConCodigo() {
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
export function olvidarMesa() {
    Store.guardarMesa(null);
    Store.setModal(null);
}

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
export async function procesarCodigoMesa(codigo) {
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
export function vigilarMesa() {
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
export function iniciarEscaner() {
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
    // Video y marco cuadrados, para que el marco coincida con el recuadro de la ventana
    const marco = (ancho, alto) => {
        const lado = Math.floor(Math.min(ancho, alto) * 0.7);
        return { width: lado, height: lado };
    };
    lectorQr.start({ facingMode: 'environment' }, { fps: 10, aspectRatio: 1, qrbox: marco }, async (texto) => {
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

/** Cierra la ventana abierta y apaga la cámara si estaba leyendo un QR. */
export function cerrarModal() {
    detenerEscaner();
    Store.setModal(null);
}
