import { Store } from '../store.js';
import { UI } from '../components/uiComponents.js';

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
    const currentStats = Store.reportsStats[Store.reportsFilter] || Store.reportsStats['Mes'];
    const grilla = 'grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 w-full lg:max-w-[820px]';

    const content = `
        <div class="w-full max-w-4xl lg:max-w-none mx-auto px-4 sm:px-6">

            <section class="flex flex-col gap-3.5 mb-6">
                ${UI.SectionTitle({ text: 'Ventas del día' })}
                <div class="${grilla}">
                    ${UI.StatCard({ label: 'TOTAL', value: '300,000-COP', detail: '67 productos vendidos' })}
                    ${UI.StatCard({
                        label: 'Producto más vendido',
                        value: 'Arepa con queso',
                        detail: '12 unidades',
                        valueFont: 'poppins'
                    })}
                </div>
            </section>

            <section class="flex flex-col gap-3">
                ${UI.SectionTitle({ text: 'Filtrar' })}
                <div class="mb-0.5">
                    ${UI.Dropdown({
                        id: 'btn-toggle-reports-dropdown',
                        options: ['Mes', 'Semana', 'Día', 'Año'],
                        selected: Store.reportsFilter,
                        open: isReportsDropdownOpen,
                        optionAttr: 'data-select-report-filter'
                    })}
                </div>
                <div class="${grilla}">
                    ${UI.StatCard({ label: 'TOTAL', value: currentStats.total, detail: currentStats.units })}
                    ${UI.StatCard({
                        label: 'Producto más vendido',
                        value: currentStats.topProduct,
                        detail: currentStats.topUnits,
                        valueFont: 'poppins'
                    })}
                </div>
            </section>

        </div>
    `;

    return UI.AdminLayout({
        title: 'Reportes',
        backAction: 'back-to-dashboard',
        backLabel: 'Volver al panel',
        content,
        contentClass: 'items-stretch justify-start pt-7 pb-16'
    });
}
