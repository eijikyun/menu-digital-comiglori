import { Icons } from '../components/icons.js';
import { retroPatternBg } from '../components/retroPatternBg.js';

// Pantalla de selección de perfiles administrativos
export function renderAdminProfiles() {
  const profiles = [
    {
      id: 'admin_dashboard',
      title: 'Admin',
      image: './assets/ic_perfil1.png'
    },
    {
      id: 'kitchen',
      title: 'Cocina',
      image: './assets/ic_perfil_cocina.png'
    },
    {
      id: 'sales',
      title: 'Ventas',
      image: './assets/ic_perfil_ventas.png'
    }
  ];

  const cardsHtml = `
    <div class="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-7 lg:gap-14 w-full max-w-4xl lg:max-w-6xl mx-auto my-auto py-4">
      ${profiles.map(p => `
        <div
          data-select-profile="${p.id}"
          class="w-[201px] h-[182px] lg:w-[330px] lg:h-[300px] bg-[#F3DDD5] rounded-[41px] lg:rounded-[56px] border-[2.5px] lg:border-[5px] border-black flex flex-col items-center justify-center shadow-xl cursor-pointer card-press hover:bg-[#FFE7DF] hover:scale-105 transition-all select-none"
        >
          <div class="w-[72px] h-[72px] lg:w-[120px] lg:h-[120px] flex items-center justify-center flex-shrink-0">
            <img
              src="${p.image}"
              alt="${p.title}"
              class="w-full h-full object-contain pointer-events-none"
            />
          </div>

          <span class="font-bagel text-black text-[22px] lg:text-[34px] mt-3.5 lg:mt-6 leading-tight text-center">
            ${p.title}
          </span>
        </div>
      `).join('')}
    </div>
  `;

  return `
    <div class="w-full min-h-screen flex flex-col bg-black fondo-retro-lg select-none">
      
      <header class="w-full bg-black px-4 py-4 flex items-center z-20 lg:w-auto lg:mx-3 lg:mt-3 lg:rounded-full lg:px-6 lg:py-3 lg:shadow-xl">
        <button
          type="button"
          data-action="back-to-home"
          class="w-[36px] h-[36px] lg:w-[64px] lg:h-[64px] lg:mr-6 lg:[&>svg]:w-11 lg:[&>svg]:h-11 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors mr-2 cursor-pointer active:scale-90"
          aria-label="Volver al inicio"
          title="Volver"
        >
          ${Icons.arrowLeft("w-6 h-6", 2.5)}
        </button>

        <h1 class="font-bagel text-white text-[24px] tracking-wide leading-none lg:text-[44px]">
          Selecciona tu perfil
        </h1>
      </header>

      ${retroPatternBg(cardsHtml, "flex-1 overflow-y-auto", "items-center justify-center px-4 py-8")}

    </div>
  `;
}
