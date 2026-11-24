import { Icons } from '../components/icons.js';
import { retroPatternBg } from '../components/retroPatternBg.js';
import { Store } from '../store.js';

// Pantalla de reportes y estadísticas

// Estado del menú desplegable de filtros
let isReportsDropdownOpen = false;

export function toggleReportsDropdown() {
  isReportsDropdownOpen = !isReportsDropdownOpen;
}

export function setReportsDropdownOpen(val) {
  isReportsDropdownOpen = val;
}

export function renderAdminReports() {
  const filterOptions = ['Mes', 'Semana', 'Día', 'Año'];
  const currentStats = Store.reportsStats[Store.reportsFilter] || Store.reportsStats['Mes'];

  const contentHtml = `
    <div class="w-full max-w-4xl lg:max-w-none mx-auto px-4 sm:px-6">

      <div class="flex flex-col mb-6">
        <div class="w-fit bg-black rounded-full border-[2px] border-black px-6 py-2 lg:px-8 lg:py-3 shadow-lg mb-3.5">
          <span class="font-bagel text-white text-[20px] lg:text-[28px] tracking-wide leading-none">
            Ventas del día
          </span>
        </div>

        <div class="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 w-full lg:max-w-[820px]">
          <div class="min-h-[135px] lg:min-h-[190px] bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-4 lg:p-6 shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col justify-start select-none">
            <span class="font-bagel text-black text-[14px] lg:text-[18px] leading-tight">
              TOTAL
            </span>
            <span class="font-bagel text-black text-[18px] sm:text-[20px] lg:text-[32px] mt-1 leading-tight">
              300,000-COP
            </span>
            <span class="font-poppins text-black text-[12px] sm:text-[13px] lg:text-[16px] mt-1 font-normal leading-tight">
              67 productos vendidos
            </span>
          </div>

          <div class="min-h-[135px] lg:min-h-[190px] bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-4 lg:p-6 shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col justify-start select-none">
            <span class="font-bagel text-black text-[13px] lg:text-[18px] leading-tight">
              Producto más vendido
            </span>
            <span class="font-poppins font-bold text-black text-[13px] sm:text-[14px] lg:text-[17px] mt-1 leading-tight">
              Arepa con queso
            </span>
            <span class="font-poppins text-black text-[12px] sm:text-[13px] lg:text-[16px] mt-1 font-normal leading-tight">
              12 unidades
            </span>
          </div>
        </div>
      </div>

      <div class="flex flex-col">
        <div class="w-fit bg-black rounded-full border-[2px] border-black px-6 py-2 lg:px-8 lg:py-3 shadow-lg mb-3">
          <span class="font-bagel text-white text-[20px] lg:text-[28px] tracking-wide leading-none">
            Filtrar
          </span>
        </div>

        <div class="relative mb-3.5">
          <div
            id="btn-toggle-reports-dropdown"
            class="w-[220px] h-[44px] bg-white rounded-full border-[2px] border-black px-2 flex items-center justify-between shadow-md cursor-pointer select-none transition-transform active:scale-95"
          >
            <div class="flex-1 h-[32px] bg-[#581E19] hover:bg-[#451612] rounded-full flex items-center justify-center px-4 transition-colors">
              <span class="font-poppins font-bold text-white text-[13px] leading-none">
                ${Store.reportsFilter}
              </span>
            </div>

            <span class="text-black ml-2 mr-1 transition-transform ${isReportsDropdownOpen ? 'rotate-180' : ''}">
              ${Icons.chevronDown("w-5 h-5")}
            </span>
          </div>

          ${isReportsDropdownOpen ? `
            <div class="absolute top-[48px] left-0 w-[220px] bg-white rounded-[18px] border-[2px] border-black shadow-xl py-1 z-30 overflow-hidden">
              ${filterOptions.map(opt => `
                <button
                  type="button"
                  data-select-report-filter="${opt}"
                  class="w-full px-4 py-2 text-left font-poppins text-[13px] font-bold transition-colors cursor-pointer flex items-center justify-between ${
                    Store.reportsFilter === opt
                      ? 'bg-[#581E19] text-white'
                      : 'text-black hover:bg-black/5'
                  }"
                >
                  <span>${opt}</span>
                  ${Store.reportsFilter === opt ? Icons.check('w-3.5 h-3.5') : ''}
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div class="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 w-full lg:max-w-[820px]">
          <div class="min-h-[135px] lg:min-h-[190px] bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-4 lg:p-6 shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col justify-start select-none">
            <span class="font-bagel text-black text-[14px] lg:text-[18px] leading-tight">
              TOTAL
            </span>
            <span class="font-bagel text-black text-[18px] sm:text-[20px] lg:text-[32px] mt-1 leading-tight">
              ${currentStats.total}
            </span>
            <span class="font-poppins text-black text-[12px] sm:text-[13px] lg:text-[16px] mt-1 font-normal leading-tight">
              ${currentStats.units}
            </span>
          </div>

          <div class="min-h-[135px] lg:min-h-[190px] bg-[#EFE9E7] rounded-[24px] border-[2.5px] border-black p-4 lg:p-6 shadow-[0_6px_16px_rgba(0,0,0,0.3)] flex flex-col justify-start select-none">
            <span class="font-bagel text-black text-[13px] lg:text-[18px] leading-tight">
              Producto más vendido
            </span>
            <span class="font-poppins font-bold text-black text-[13px] sm:text-[14px] lg:text-[17px] mt-1 leading-tight">
              ${currentStats.topProduct}
            </span>
            <span class="font-poppins text-black text-[12px] sm:text-[13px] lg:text-[16px] mt-1 font-normal leading-tight">
              ${currentStats.topUnits}
            </span>
          </div>
        </div>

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
          Reportes
        </h1>
      </header>

      ${retroPatternBg(contentHtml, "flex-1 overflow-y-auto", "items-stretch justify-start pt-7 pb-16")}

    </div>
  `;
}
