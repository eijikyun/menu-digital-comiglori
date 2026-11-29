import { UI } from '../components/uiComponents.js';

// Pantalla de inicio de sesión del personal
export function renderAdminAuth() {
    const campo = 'w-full h-[48px] lg:h-[60px] bg-white rounded-full border-[2.5px] border-black px-4 shadow-sm ' +
        'font-poppins text-center text-[15px] lg:text-[18px] text-black placeholder:text-[#888888] ' +
        'focus:outline-none';

    const content = `
        <form id="admin-auth-form" class="flex flex-col items-center select-none" onsubmit="return false">

            <div class="w-[300px] sm:w-[320px] lg:w-[520px] bg-[#F3DDD5] rounded-[38px] lg:rounded-[56px] border-[3.5px]
                lg:border-[5px] border-black p-6 sm:p-7 lg:p-12 shadow-brutal flex flex-col items-center gap-3">
                <img src="./assets/ic_perfil1.png" alt="" class="w-[96px] h-[96px] lg:w-[130px] lg:h-[130px]
                    object-contain pointer-events-none drop-shadow-sm mb-3" />

                <label for="admin-auth-email" class="sr-only">Correo</label>
                <input id="admin-auth-email" type="email" placeholder="correo" autocomplete="username"
                    class="${campo}" />

                <label for="admin-auth-password" class="sr-only">Contraseña</label>
                <input id="admin-auth-password" type="password" placeholder="contraseña"
                    autocomplete="current-password"
                    class="${campo}" />
            </div>

            ${UI.Button({
                label: 'Ingresar',
                attrs: 'id="btn-admin-auth-submit"',
                extraClasses: 'w-[180px] lg:w-[260px] mt-5'
            })}

            <p id="admin-auth-error" role="alert" class="hidden max-w-[300px] font-poppins text-xs text-white
                bg-black/70 px-3 py-1 rounded-full font-bold mt-3 text-center"></p>
        </form>
    `;

    return UI.AdminLayout({
        title: 'Ingreso del personal',
        backAction: 'back-to-home',
        backLabel: 'Volver al inicio',
        content,
        outerClass: 'flex-1 overflow-hidden',
        contentClass: 'items-center justify-center px-4 py-8'
    });
}
