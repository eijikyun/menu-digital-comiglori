import { UI } from '../components/uiComponents.js';

// Panel principal de administración
export function renderAdminDashboard() {
    const opciones = [
        { dest: 'admin_reports', label: 'Ver reporte' },
        { dest: 'admin_inventory', label: 'Modificar inventario' },
        { dest: 'admin_roles', label: 'Administrar roles' }
    ];

    const content = `
        <nav class="w-full max-w-[320px] lg:max-w-[520px] flex flex-col items-center space-y-5 lg:space-y-7 my-auto
            py-8" aria-label="Opciones del administrador">
            ${opciones.map(o => UI.Button({
                label: o.label,
                variant: 'burgundy',
                attrs: `data-admin-dest="${o.dest}"`,
                extraClasses: 'w-full'
            })).join('')}
        </nav>
    `;

    return UI.AdminLayout({
        title: 'Panel de Administrador',
        backAction: 'back-to-profiles',
        backLabel: 'Volver a perfiles',
        content,
        outerClass: 'flex-1 overflow-hidden',
        contentClass: 'items-center justify-center px-4'
    });
}
