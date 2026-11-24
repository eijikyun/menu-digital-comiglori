import { Icons } from '../components/icons.js';
import { retroPatternBg } from '../components/retroPatternBg.js';

// Panel principal de administración
export function renderAdminDashboard() {
  const contentHtml = `
    <div class="w-full max-w-[320px] lg:max-w-[520px] flex flex-col items-center space-y-5 lg:space-y-7 my-auto py-8">
      
      <button
        type="button"
        data-admin-dest="admin_reports"
        class="w-full h-[58px] lg:h-[78px] bg-[#581E19] hover:bg-[#451612] text-white font-bagel text-[20px] lg:text-[30px] tracking-wide rounded-full border-[2.5px] border-black shadow-xl flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
      >
        Ver reporte
      </button>

      <button
        type="button"
        data-admin-dest="admin_inventory"
        class="w-full h-[58px] lg:h-[78px] bg-[#581E19] hover:bg-[#451612] text-white font-bagel text-[20px] lg:text-[30px] tracking-wide rounded-full border-[2.5px] border-black shadow-xl flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
      >
        Modificar inventario
      </button>

      <button
        type="button"
        data-admin-dest="admin_roles"
        class="w-full h-[58px] lg:h-[78px] bg-[#581E19] hover:bg-[#451612] text-white font-bagel text-[20px] lg:text-[30px] tracking-wide rounded-full border-[2.5px] border-black shadow-xl flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
      >
        Administrar roles
      </button>

    </div>
  `;

  return `
    <div class="w-full min-h-screen flex flex-col bg-black fondo-retro-lg select-none">
      
      <header class="w-full bg-black px-4 py-4 flex items-center z-20 lg:w-auto lg:mx-3 lg:mt-3 lg:rounded-full lg:px-6 lg:py-3 lg:shadow-xl">
        <button
          type="button"
          data-action="back-to-profiles"
          class="w-[36px] h-[36px] lg:w-[64px] lg:h-[64px] lg:mr-6 lg:[&>svg]:w-11 lg:[&>svg]:h-11 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors mr-2 cursor-pointer active:scale-90"
          aria-label="Volver a perfiles"
          title="Volver"
        >
          ${Icons.arrowLeft("w-6 h-6", 2.5)}
        </button>

        <h1 class="font-bagel text-white text-[24px] tracking-wide leading-none lg:text-[44px]">
          Panel de Administrador
        </h1>
      </header>

      ${retroPatternBg(contentHtml, "flex-1 overflow-hidden", "items-center justify-center px-4")}

    </div>
  `;
}
