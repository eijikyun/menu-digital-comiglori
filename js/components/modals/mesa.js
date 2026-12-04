import { Store, esc } from '../../store.js';
import { UI } from '../uiComponents.js';
import { ventanaDeAviso, tituloDeAviso, parrafoDeAviso, iconoDeAviso, tituloCentrado }
    from './aviso.js';

/**
 * Campo para unirse a la mesa con el código de 4 dígitos.
 * @returns {string} HTML
 */
function campoDeCodigoDeMesa() {
    return `
            <form class="flex gap-2" onsubmit="return false">
                <label for="input-codigo-mesa" class="sr-only">Código de 4 dígitos</label>
                <input id="input-codigo-mesa" type="text" inputmode="numeric" maxlength="4" placeholder="0000"
                    class="flex-1 min-w-0 h-[50px] bg-white rounded-[16px] border-[2.5px] border-black px-4 font-bagel
                        text-[24px] tracking-[0.4em] text-center focus:outline-none focus:border-[#EE5622]" />
                ${UI.Button({ label: 'Unirme', size: 'sm', attrs: 'id="btn-unirse-mesa"', extraClasses: 'px-5 shrink-0' })}
            </form>
            <p id="mesa-error" role="alert" class="hidden font-poppins text-[13px] text-[#B23A12] font-semibold"></p>
        `;
}

// Contenido de la ventana según el estado de la mesa; cada función recibe la mesa del cliente
const VISTAS_DE_MESA = {
    Pendiente(m) {
        return `
                ${iconoDeAviso('espera')}
                ${tituloCentrado(`Mesa ${m.numero}`)}
                ${parrafoDeAviso(
                    'Le avisamos a Ventas que llegaste. En cuanto abran tu mesa podrás pedir. ' +
                    'Mientras tanto puedes mirar el menú.'
                )}
                <p class="font-poppins font-bold text-[14px] text-[#EE5622]
                    animate-pulse" role="status">Esperando aprobación...</p>
                ${UI.Button({
                    label: 'Ver el menú mientras espero',
                    size: 'sm',
                    attrs: 'data-modal-close="true"',
                    extraClasses: 'w-full'
                })}
            `;
    },
    Aprobada(m) {
        return `
                ${iconoDeAviso('ok')}
                ${tituloCentrado(`Mesa ${m.numero} abierta`)}
                ${parrafoDeAviso(
                    'Ya puedes pedir desde tu celular. Si tus acompañantes también quieren pedir, ' +
                    'compárteles este código:'
                )}
                <p class="font-bagel text-[40px] text-center tracking-[0.3em] text-black">${m.codigoAcceso}</p>
                ${UI.Button({
                    label: 'Ver el menú',
                    size: 'sm',
                    attrs: 'data-modal-close="true"',
                    extraClasses: 'w-full'
                })}
            `;
    },
    Unirse(m) {
        return `
                ${tituloDeAviso(`Mesa ${m.numero}`)}
                ${parrafoDeAviso(esc(
                    m.mensaje || 'Esta mesa ya está abierta. ' +
                        'Escribe el código de 4 dígitos que tiene tu acompañante.'
                ))}
                ${campoDeCodigoDeMesa()}
            `;
    },
    Cerrada(m) {
        return `
                ${iconoDeAviso('no')}
                ${tituloCentrado('Tu mesa se cerró')}
                ${parrafoDeAviso(esc(
                    m.mensaje || 'La atención de esta mesa terminó. ' +
                        'Si sigues en el restaurante, escanea de nuevo el QR.'
                ))}
                ${UI.Button({
                    label: 'Entendido',
                    size: 'sm',
                    attrs: 'data-olvidar-mesa="true"',
                    extraClasses: 'w-full'
                })}
            `;
    }
};

// Ventanas para pedir y para abrir la mesa
export const MODALES_DE_MESA = {
    /**
     * Para pedir hace falta una mesa abierta o una cuenta de cliente.
     * @returns {string} HTML
     */
    pedir_requisito() {
        return ventanaDeAviso(`
            ${tituloDeAviso('¿Cómo quieres pedir?')}
            ${parrafoDeAviso('Puedes ver el menú sin registrarte. Para enviar el pedido elige una opción:')}
            ${UI.Button({
                label: 'Estoy en el restaurante: escanear mi mesa',
                size: 'sm',
                attrs: 'data-abrir-escaner="true"',
                extraClasses: 'w-full px-4 py-3 h-auto'
            })}
            ${UI.Button({
                label: 'Pedir a domicilio o para recoger',
                variant: 'burgundy',
                size: 'sm',
                attrs: 'data-nav="cliente_auth"',
                extraClasses: 'w-full px-4 py-3 h-auto'
            })}
        `);
    },

    /**
     * Cámara para leer el QR de la mesa.
     * @returns {string} HTML
     */
    escanear_qr() {
        return ventanaDeAviso(`
            ${tituloDeAviso('Escanea el QR de tu mesa')}
            <div id="lector-qr" class="w-full aspect-square bg-black rounded-[20px] overflow-hidden"></div>
            <p id="escaner-error" role="alert" class="hidden font-poppins text-[13px] text-[#B23A12] font-semibold"></p>
            ${UI.Button({
                label: 'Cancelar',
                variant: 'dark',
                size: 'sm',
                attrs: 'data-cerrar-escaner="true"',
                extraClasses: 'w-full'
            })}
        `);
    },

    /**
     * Estado de la mesa del cliente después de escanear.
     * @returns {string} HTML
     */
    mesa_estado() {
        const m = Store.mesa;
        if (!m) return '';
        const vista = Object.hasOwn(VISTAS_DE_MESA, m.estado) ? m.estado : 'Cerrada';
        return ventanaDeAviso(VISTAS_DE_MESA[vista](m), vista !== 'Unirse');
    }
};
