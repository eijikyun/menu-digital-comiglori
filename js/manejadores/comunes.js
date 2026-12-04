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
