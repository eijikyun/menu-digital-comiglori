import { Store } from '../store.js';
import { UI } from '../components/uiComponents.js';

// Pantalla de cuenta del cliente: iniciar sesión o crear una cuenta para pedir a domicilio o para recoger
export function renderClienteAuth() {
    const registro = Store.modoCuenta === 'registro';
    const campo = 'w-full h-[48px] bg-white rounded-full border-[2.5px] border-black px-4 font-poppins text-[15px] ' +
        'text-black placeholder:text-[#888888] focus:outline-none focus:border-[#EE5622]';
    const etiqueta = 'font-poppins font-semibold text-[13px] text-black pl-2';
    const pestana = (activa) => 'flex-1 h-[40px] rounded-full font-poppins font-bold text-[14px] transition-colors ' +
        (activa ? 'bg-[#EE5622] text-white' : 'text-black');

    return `
        <div class="w-full min-h-screen bg-[#F2EDEC] flex flex-col select-none">
            ${UI.Header({
                title: 'Mi cuenta',
                backAction: 'back-to-cart',
                backLabel: 'Volver al carrito',
                variant: 'client'
            })}

            <main class="w-full max-w-md mx-auto px-5 py-6 flex flex-col gap-5">
                <p class="font-poppins text-[14px] text-black">
                    Para pedir a domicilio o para recoger necesitas una cuenta.
                    Si estás en el restaurante, mejor escanea el QR de tu mesa.
                </p>

                <div class="flex gap-1 bg-white rounded-full border-[2px] border-black p-1" role="tablist">
                    <button type="button" role="tab" aria-selected="${!registro}" data-modo-cuenta="ingresar"
                        class="${pestana(!registro)}">Ingresar</button>
                    <button type="button" role="tab" aria-selected="${registro}" data-modo-cuenta="registro"
                        class="${pestana(registro)}">Crear cuenta</button>
                </div>

                <form id="form-cuenta-cliente" class="flex flex-col gap-3" onsubmit="return false" novalidate>
                    ${registro ? `
                        <label for="cliente-nombres" class="${etiqueta}">Nombres</label>
                        <input id="cliente-nombres" type="text" autocomplete="given-name" maxlength="50"
                            class="${campo}" />
                        <label for="cliente-apellidos" class="${etiqueta}">Apellidos</label>
                        <input id="cliente-apellidos" type="text" autocomplete="family-name" maxlength="50"
                            class="${campo}" />
                        <label for="cliente-telefono" class="${etiqueta}">Celular</label>
                        <input id="cliente-telefono" type="tel" inputmode="numeric" autocomplete="tel" maxlength="10"
                            placeholder="3001234567" class="${campo}" />
                    ` : ''}
                    <label for="cliente-email" class="${etiqueta}">Correo</label>
                    <input id="cliente-email" type="email" autocomplete="email" maxlength="150" class="${campo}" />
                    <label for="cliente-password"
                        class="${etiqueta}">Contraseña${registro ? ', mínimo 8 caracteres' : ''}</label>
                    <input id="cliente-password" type="password"
                        autocomplete="${registro ? 'new-password' : 'current-password'}" class="${campo}" />

                    <p id="cliente-error" role="alert" class="hidden font-poppins text-[13px] text-white bg-black/80
                        px-3 py-2 rounded-[14px] font-semibold text-center"></p>

                    ${UI.Button({
                        label: registro ? 'Crear cuenta' : 'Ingresar',
                        attrs: 'id="btn-cuenta-cliente"',
                        extraClasses: 'w-full mt-2'
                    })}
                </form>
            </main>
        </div>
    `;
}
