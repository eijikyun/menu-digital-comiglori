import { crearApp } from './app.js';

const puerto = Number(process.env.PORT) || 3000;

if (!process.env.JWT_SECRET) {
    console.error('Falta JWT_SECRET en el archivo .env');
    process.exit(1);
}

crearApp().listen(puerto, () => {
    console.log(`Servidor activo en http://localhost:${puerto}`);
});
