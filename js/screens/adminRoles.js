import { Icons } from '../components/icons.js';
import { retroPatternBg } from '../components/retroPatternBg.js';

// Pantalla de administración de roles
export function renderAdminRoles() {
  const contentHtml = `
    <div class="w-full max-w-xl lg:max-w-4xl mx-auto flex flex-col items-center px-4">

      <div class="flex items-start justify-center gap-4 sm:gap-6 lg:gap-10">
        
        <div class="flex flex-col items-center w-[150px] lg:w-[250px]">
          <div class="w-[150px] lg:w-[250px] h-[170px] lg:h-[270px] bg-[#F3DDD5] rounded-[32px] lg:rounded-[48px] border-[2.5px] lg:border-[5px] border-black shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center p-3 select-none">
            <div class="w-[72px] h-[72px] lg:w-[120px] lg:h-[120px] flex items-center justify-center flex-shrink-0">
              <img
                src="./assets/ic_perfil_ventas.png"
                alt="Ventas"
                class="w-full h-full object-contain pointer-events-none"
              />
            </div>

            <span class="font-bagel text-black text-[20px] lg:text-[32px] mt-2.5 lg:mt-4 leading-none">
              Ventas
            </span>
          </div>

          <button
            type="button"
            data-toast="Cambiar contraseña de Ventas"
            class="w-[150px] lg:w-[250px] h-[38px] lg:h-[52px] lg:mt-3 bg-[#EE5622] hover:bg-[#d94716] text-white rounded-full border-[2px] border-black shadow-md flex items-center justify-center mt-2 cursor-pointer transition-transform active:scale-95"
          >
            <span class="font-poppins font-bold text-[11.5px] lg:text-[16px] tracking-tight leading-none">
              Cambiar contraseña
            </span>
          </button>

          <button
            type="button"
            data-toast="Área de Ventas bloqueada"
            class="w-[150px] lg:w-[250px] h-[38px] lg:h-[52px] lg:mt-3 bg-[#581E19] hover:bg-[#431612] text-white rounded-full border-[2px] border-black shadow-md flex items-center justify-center mt-2 cursor-pointer transition-transform active:scale-95"
          >
            <span class="font-poppins font-bold text-[11.5px] lg:text-[16px] tracking-tight leading-none">
              Bloquear área
            </span>
          </button>
        </div>

        <div class="flex flex-col items-center w-[150px] lg:w-[250px]">
          <div class="w-[150px] lg:w-[250px] h-[170px] lg:h-[270px] bg-[#F3DDD5] rounded-[32px] lg:rounded-[48px] border-[2.5px] lg:border-[5px] border-black shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center p-3 select-none">
            <div class="w-[72px] h-[72px] lg:w-[120px] lg:h-[120px] flex items-center justify-center flex-shrink-0">
              <img
                src="./assets/ic_perfil_cocina.png"
                alt="Cocina"
                class="w-full h-full object-contain pointer-events-none"
              />
            </div>

            <span class="font-bagel text-black text-[20px] lg:text-[32px] mt-2.5 lg:mt-4 leading-none">
              Cocina
            </span>
          </div>

          <button
            type="button"
            data-toast="Cambiar contraseña de Cocina"
            class="w-[150px] lg:w-[250px] h-[38px] lg:h-[52px] lg:mt-3 bg-[#EE5622] hover:bg-[#d94716] text-white rounded-full border-[2px] border-black shadow-md flex items-center justify-center mt-2 cursor-pointer transition-transform active:scale-95"
          >
            <span class="font-poppins font-bold text-[11.5px] lg:text-[16px] tracking-tight leading-none">
              Cambiar contraseña
            </span>
          </button>

          <button
            type="button"
            data-toast="Área de Cocina bloqueada"
            class="w-[150px] lg:w-[250px] h-[38px] lg:h-[52px] lg:mt-3 bg-[#581E19] hover:bg-[#431612] text-white rounded-full border-[2px] border-black shadow-md flex items-center justify-center mt-2 cursor-pointer transition-transform active:scale-95"
          >
            <span class="font-poppins font-bold text-[11.5px] lg:text-[16px] tracking-tight leading-none">
              Bloquear área
            </span>
          </button>
        </div>

      </div>

      <div class="flex flex-col items-center w-[150px] lg:w-[250px] mt-5">
        <div class="w-[150px] lg:w-[250px] h-[170px] lg:h-[270px] bg-[#F3DDD5] rounded-[32px] lg:rounded-[48px] border-[2.5px] lg:border-[5px] border-black shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center p-3 select-none">
          <div class="w-[72px] h-[72px] lg:w-[120px] lg:h-[120px] flex items-center justify-center flex-shrink-0">
            <img
              src="./assets/ic_perfil1.png"
              alt="Admin"
              class="w-full h-full object-contain pointer-events-none"
            />
          </div>

          <span class="font-bagel text-black text-[20px] lg:text-[32px] mt-2.5 lg:mt-4 leading-none">
            Admin
          </span>
        </div>

        <button
          type="button"
          data-toast="Cambiar contraseña de Admin"
          class="w-[150px] lg:w-[250px] h-[38px] lg:h-[52px] lg:mt-3 bg-[#581E19] hover:bg-[#431612] text-white rounded-full border-[2px] border-black shadow-md flex items-center justify-center mt-2 cursor-pointer transition-transform active:scale-95"
        >
          <span class="font-poppins font-bold text-[11.5px] lg:text-[16px] tracking-tight leading-none">
            Cambiar contraseña
          </span>
        </button>
      </div>

    </div>
  `;

  return `
    <div class="w-full min-h-screen flex flex-col bg-black fondo-retro-lg select-none">
      
      <header class="w-full bg-black px-4 pt-4 pb-4 flex items-center z-20 lg:w-auto lg:mx-3 lg:mt-3 lg:rounded-full lg:px-6 lg:py-3 lg:shadow-xl">
        <button
          type="button"
          data-action="back-to-dashboard"
          class="w-[36px] h-[36px] lg:w-[64px] lg:h-[64px] lg:mr-6 lg:[&>svg]:w-11 lg:[&>svg]:h-11 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors mr-2 cursor-pointer active:scale-90"
          aria-label="Volver al panel"
          title="Volver"
        >
          ${Icons.arrowLeft("w-6 h-6", 2.5)}
        </button>

        <h1 class="font-bagel text-white text-[24px] tracking-wide leading-none lg:text-[44px]">
          Roles
        </h1>
      </header>

      ${retroPatternBg(contentHtml, "flex-1 overflow-y-auto", "items-center justify-start pt-6 pb-16")}

    </div>
  `;
}
