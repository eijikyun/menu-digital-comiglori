import { UI } from '../components/uiComponents.js';

// Pantalla de administración de roles
export function renderAdminRoles() {
  const roles = [
    { title: 'Ventas', image: './assets/ic_perfil_ventas.png', bloquear: true },
    { title: 'Cocina', image: './assets/ic_perfil_cocina.png', bloquear: true },
    { title: 'Admin', image: './assets/ic_perfil1.png', bloquear: false }
  ];

  const tarjetaRol = (rol) => `
    <div class="flex flex-col items-center gap-2 lg:gap-3 w-[150px] lg:w-[250px]">
      ${UI.ProfileCard({ title: rol.title, image: rol.image, compact: true })}
      ${UI.Button({ label: 'Cambiar contraseña', variant: rol.bloquear ? 'orange' : 'burgundy', size: 'sm', attrs: `data-toast="Cambiar contraseña de ${rol.title}"`, extraClasses: 'w-full' })}
      ${rol.bloquear ? UI.Button({ label: 'Bloquear área', variant: 'burgundy', size: 'sm', attrs: `data-toast="Área de ${rol.title} bloqueada"`, extraClasses: 'w-full' }) : ''}
    </div>
  `;

  const content = `
    <div class="w-full max-w-xl lg:max-w-4xl mx-auto flex flex-col items-center gap-5 px-4">
      <div class="flex items-start justify-center gap-4 sm:gap-6 lg:gap-10">
        ${roles.slice(0, 2).map(tarjetaRol).join('')}
      </div>
      ${tarjetaRol(roles[2])}
    </div>
  `;

  return UI.AdminLayout({ title: 'Roles', backAction: 'back-to-dashboard', backLabel: 'Volver al panel', content, contentClass: 'items-center justify-start pt-6 pb-16' });
}
