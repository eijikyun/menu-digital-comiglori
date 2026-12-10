import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { fileURLToPath } from 'node:url';
import authRoutes from './routes/auth.routes.js';
import mesasRoutes from './routes/mesas.routes.js';
import pedidosRoutes from './routes/pedidos.routes.js';
import productosRoutes from './routes/productos.routes.js';
import gestionRoutes from './routes/gestion.routes.js';
import reportesRoutes from './routes/reportes.routes.js';
import categoriasRoutes from './routes/categorias.routes.js';
import anadidosRoutes from './routes/anadidos.routes.js';
import usuariosRoutes from './routes/usuarios.routes.js';
import { limiteGeneral } from './middlewares/limites.js';

const CARPETA_VISTAS = fileURLToPath(new URL('./views', import.meta.url));
const CARPETA_PUBLICA = fileURLToPath(new URL('./public', import.meta.url));
const CARPETA_IMAGENES = fileURLToPath(new URL('../../assets', import.meta.url));

/**
 * Arma la aplicación de Express sin ponerla a escuchar, así las pruebas la pueden iniciar en otro puerto.
 * @returns {import('express').Express} La aplicación con sus rutas y sus manejadores de error
 */
export function crearApp() {
    const app = express();

    app.disable('x-powered-by');
    app.set('view engine', 'ejs');
    app.set('views', CARPETA_VISTAS);

    app.use(cors());
    app.use(express.json({ limit: '20kb' }));
    app.use(express.urlencoded({ extended: false, limit: '20kb' }));
    app.use('/api/v1', limiteGeneral);

    app.use('/api/v1/auth', authRoutes);
    app.use('/api/v1/mesas', mesasRoutes);
    app.use('/api/v1/pedidos', pedidosRoutes);
    app.use('/api/v1/productos', productosRoutes);
    app.use('/api/v1/reportes', reportesRoutes);
    app.use('/api/v1/categorias', categoriasRoutes);
    app.use('/api/v1/anadidos', anadidosRoutes);
    app.use('/api/v1/usuarios', usuariosRoutes);

    app.get('/api/v1/estado', (req, res) => {
        res.json({ estado: 'Servidor del Menú Digital activo' });
    });

    // Páginas generadas por el servidor con EJS, con sus estilos y las fotos del menú
    app.use('/gestion/estatico', express.static(CARPETA_PUBLICA));
    app.use('/assets', express.static(CARPETA_IMAGENES));
    app.use('/gestion', gestionRoutes);

    // Ruta que no existe
    app.use((req, res) => {
        res.status(404).json({ mensaje: 'Ruta no encontrada' });
    });

    // Errores: JSON mal formado responde 400 y cualquier otro error responde 500 sin mostrar detalles internos
    app.use((error, req, res, _next) => {
        if (error.type === 'entity.parse.failed') {
            return res.status(400).json({ mensaje: 'Los datos enviados no tienen un formato válido' });
        }
        console.error('Error en el servidor:', error.message);
        res.status(500).json({ mensaje: 'Ocurrió un error en el servidor, intenta de nuevo' });
    });

    return app;
}
