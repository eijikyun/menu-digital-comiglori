// Contenedor con fondo retro de patrón
export function retroPatternBg(contentHtml, className = '', contentClassName = '') {
    return `
        <div class="relative w-full h-full min-h-[600px] bg-[#C6471E] lg:bg-transparent overflow-hidden flex flex-col
            ${className}">
            <svg
                class="absolute inset-0 w-full h-full pointer-events-none lg:hidden"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 360 800"
                preserveAspectRatio="xMidYMid slice"
            >
                <path fill="#C6471E" d="M0,0h360v800h-360z" />
                <path fill="#B03A14" d="M30,100 A60,80 0 1 0 150,100 A60,80 0 1 0 30,100 Z" />
                <path fill="#D85828" d="M60,100 A30,40 0 1 0 120,100 A30,40 0 1 0 60,100 Z" />
                <path fill="#B03A14" d="M210,100 A60,80 0 1 0 330,100 A60,80 0 1 0 210,100 Z" />
                <path fill="#D85828" d="M240,100 A30,40 0 1 0 300,100 A30,40 0 1 0 240,100 Z" />
                <path fill="#B03A14" d="M30,260 A60,80 0 1 0 150,260 A60,80 0 1 0 30,260 Z" />
                <path fill="#D85828" d="M60,260 A30,40 0 1 0 120,260 A30,40 0 1 0 60,260 Z" />
                <path fill="#B03A14" d="M210,260 A60,80 0 1 0 330,260 A60,80 0 1 0 210,260 Z" />
                <path fill="#D85828" d="M240,260 A30,40 0 1 0 300,260 A30,40 0 1 0 240,260 Z" />
                <path fill="#B03A14" d="M30,420 A60,80 0 1 0 150,420 A60,80 0 1 0 30,420 Z" />
                <path fill="#D85828" d="M60,420 A30,40 0 1 0 120,420 A30,40 0 1 0 60,420 Z" />
                <path fill="#B03A14" d="M210,420 A60,80 0 1 0 330,420 A60,80 0 1 0 210,420 Z" />
                <path fill="#D85828" d="M240,420 A30,40 0 1 0 300,420 A30,40 0 1 0 240,420 Z" />
                <path fill="#B03A14" d="M30,580 A60,80 0 1 0 150,580 A60,80 0 1 0 30,580 Z" />
                <path fill="#D85828" d="M60,580 A30,40 0 1 0 120,580 A30,40 0 1 0 60,580 Z" />
                <path fill="#B03A14" d="M210,580 A60,80 0 1 0 330,580 A60,80 0 1 0 210,580 Z" />
                <path fill="#D85828" d="M240,580 A30,40 0 1 0 300,580 A30,40 0 1 0 240,580 Z" />
                <path fill="#B03A14" d="M30,740 A60,80 0 1 0 150,740 A60,80 0 1 0 30,740 Z" />
                <path fill="#D85828" d="M60,740 A30,40 0 1 0 120,740 A30,40 0 1 0 60,740 Z" />
                <path fill="#B03A14" d="M210,740 A60,80 0 1 0 330,740 A60,80 0 1 0 210,740 Z" />
                <path fill="#D85828" d="M240,740 A30,40 0 1 0 300,740 A30,40 0 1 0 240,740 Z" />
            </svg>

            <div class="relative z-10 w-full h-full lg:flex-1 flex flex-col
                ${contentClassName || 'items-center justify-center'}">
                ${contentHtml}
            </div>
        </div>
    `;
}
