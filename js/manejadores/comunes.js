import { esc } from '../store.js';
import { iconoDeAviso } from '../components/modals/aviso.js';

// Ayudas que comparten varios manejadores

/**
 * Escribe un mensaje de error en su párrafo y lo hace visible.
 * @param {HTMLElement} elemento Párrafo del error
 * @param {string} texto Mensaje para la persona
 */
export function mostrarErrorEn(elemento, texto) {
    elemento.textContent = texto;
    elemento.classList.remove('hidden');
}

/**
 * Vuelve a habilitar el botón que se envió y explica por qué no se pudo.
 * @param {HTMLButtonElement} boton Botón que se había deshabilitado
 * @param {HTMLElement} errorMsg Párrafo del error
 * @param {string} texto Mensaje para la persona
 */
export function liberarBotonConError(boton, errorMsg, texto) {
    boton.disabled = false;
    mostrarErrorEn(errorMsg, texto);
}

/**
 * Lee un campo sin espacios sobrantes; si no está en pantalla devuelve texto vacío.
 * @param {string} id Identificador del campo
 * @returns {string} Valor escrito
 */
export function leerCampo(id) {
    return (document.getElementById(id)?.value || '').trim();
}

/**
 * Muestra un aviso grande en el centro; se cierra solo o al tocarlo.
 * @param {'ok'|'no'|'espera'|'cocina'} tipo Qué se está avisando
 * @param {string} titulo Frase principal
 * @param {string[]} lineas Detalles debajo del título
 */
export function mostrarAvisoGrande(tipo, titulo, lineas) {
    document.getElementById('aviso-grande')?.remove();
    const aviso = document.createElement('button');
    aviso.type = 'button';
    aviso.id = 'aviso-grande';
    aviso.className = 'fixed inset-0 z-[60] w-full bg-black/50 flex items-center justify-center p-4 cursor-pointer';
    aviso.innerHTML = `
        <span role="status" class="w-full max-w-[440px] bg-[#F2EDEC] rounded-[40px] border-[3px] border-black px-7
            py-8 shadow-2xl flex flex-col items-center gap-3 text-center text-black">
            ${iconoDeAviso(tipo)}
            <span class="font-bagel text-[28px] leading-tight">${esc(titulo)}</span>
            ${lineas.map(l => `<span class="font-poppins text-[16px]">${esc(l)}</span>`).join('')}
        </span>`;
    aviso.addEventListener('click', e => {
        e.stopPropagation();
        aviso.remove();
    });
    document.body.appendChild(aviso);
    setTimeout(() => aviso.remove(), 3500);
}

// Notificaciones globales toast
export function showGlobalToast(msg) {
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
