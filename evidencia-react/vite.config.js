import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// El servidor de Node del proyecto atiende la API y las fotos en el puerto 3000.
// En desarrollo Vite le pasa esas peticiones, así el navegador las ve en el mismo origen.
const SERVIDOR = 'http://localhost:3000';

export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        proxy: {
            '/api': SERVIDOR,
            '/assets': SERVIDOR
        }
    },
    test: {
        include: ['pruebas/**/*.test.js']
    }
});
