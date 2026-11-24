import { Icons } from '../components/icons.js';
import { retroPatternBg } from '../components/retroPatternBg.js';

// Pantalla de autenticación administrativa
export function renderAdminAuth() {
  const content = `
    <div class="flex flex-col items-center select-none">
      
      <div class="w-[300px] sm:w-[320px] lg:w-[520px] bg-[#F3DDD5] rounded-[38px] lg:rounded-[56px] border-[3.5px] lg:border-[5px] border-black p-6 sm:p-7 lg:p-12 shadow-brutal flex flex-col items-center">
        
        <div class="w-[96px] h-[96px] lg:w-[130px] lg:h-[130px] flex items-center justify-center mb-6">
          <img
            src="./assets/ic_perfil1.png"
            alt="Perfil Admin"
            class="w-[96px] h-[96px] lg:w-[130px] lg:h-[130px] object-contain pointer-events-none drop-shadow-sm"
          />
        </div>

        <div class="w-full h-[48px] lg:h-[60px] bg-white rounded-full border-[2.5px] border-black px-4 flex items-center shadow-sm">
          <input
            id="admin-auth-password"
            type="password"
            placeholder="contraseña"
            class="w-full bg-transparent font-poppins text-center text-[15px] lg:text-[18px] text-black placeholder:text-[#888888] focus:outline-none"
          />
        </div>

      </div>

      <button
        type="button"
        id="btn-admin-auth-submit"
        class="w-[180px] h-[52px] lg:w-[260px] lg:h-[64px] bg-[#EE5622] hover:bg-[#d94716] text-white font-poppins font-bold text-[18px] lg:text-[24px] rounded-[18px] border-[2.5px] border-black shadow-brutal flex items-center justify-center transition-transform active:scale-95 cursor-pointer mt-5"
      >
        Ingresar
      </button>

      <p id="admin-auth-error" class="hidden font-poppins text-xs text-white bg-black/70 px-3 py-1 rounded-full font-bold mt-3 text-center">
        Contraseña incorrecta
      </p>

    </div>
  `;

  return `
    <div class="w-full min-h-screen flex flex-col bg-black fondo-retro-lg select-none">
      
      <header class="w-full bg-black px-4 pt-5 pb-3.5 flex items-center z-20 lg:w-auto lg:mx-3 lg:mt-3 lg:rounded-full lg:px-6 lg:py-3 lg:shadow-xl">
        <button
          type="button"
          data-action="back-to-home"
          class="w-[36px] h-[36px] lg:w-[64px] lg:h-[64px] lg:mr-6 lg:[&>svg]:w-11 lg:[&>svg]:h-11 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors mr-2 cursor-pointer active:scale-90"
          aria-label="Volver al inicio"
          title="Volver"
        >
          ${Icons.arrowLeft("w-6 h-6", 2.5)}
        </button>

        <h1 class="font-bagel text-white text-[26px] sm:text-[28px] tracking-wide leading-none pt-0.5 lg:text-[44px]">
          Ingresa contraseña
        </h1>
      </header>

      ${retroPatternBg(content, "flex-1 overflow-hidden", "items-center justify-center px-4 py-8")}

    </div>
  `;
}
