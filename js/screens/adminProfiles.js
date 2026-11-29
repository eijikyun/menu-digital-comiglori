import { UI } from '../components/uiComponents.js';

// Pantalla de selección de perfiles del personal
export function renderAdminProfiles() {
    const profiles = [
        { id: 'admin_dashboard', title: 'Admin', image: './assets/ic_perfil1.png' },
        { id: 'kitchen', title: 'Cocina', image: './assets/ic_perfil_cocina.png' },
        { id: 'sales', title: 'Ventas', image: './assets/ic_perfil_ventas.png' }
    ];

    const content = `
        <div class="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-7 lg:gap-14 w-full max-w-4xl
            lg:max-w-6xl mx-auto my-auto py-4">
            ${profiles.map(p => UI.ProfileCard({
                title: p.title,
                image: p.image,
                attrs: `data-select-profile="${p.id}"`
            })).join('')}
        </div>
    `;

    return UI.AdminLayout({
        title: 'Selecciona tu perfil',
        backAction: 'logout',
        backLabel: 'Cerrar sesión',
        content,
        contentClass: 'items-center justify-center px-4 py-8'
    });
}
