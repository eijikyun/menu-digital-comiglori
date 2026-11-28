import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import authRoutes from './routes/auth.routes.js';
import mesasRoutes from './routes/mesas.routes.js';
import pedidosRoutes from './routes/pedidos.routes.js';
import { limiteGeneral } from './middlewares/limites.js';

const app = express();
const puerto = Number(process.env.PORT) || 3000;

if (!process.env.JWT_SECRET) {
    console.error('Falta JWT_SECRET en el archivo .env');
    process.exit(1);
}

app.use(cors());
app.use(express.json({ limit: '20kb' }));
app.use('/api/v1', limiteGeneral);

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/mesas', mesasRoutes);
app.use('/api/v1/pedidos', pedidosRoutes);

app.get('/api/v1/estado', (req, res) => {
    res.json({ estado: 'Servidor del Menú Digital activo' });
});

// Ruta que no existe
app.use((req, res) => {
    res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

// Errores: JSON mal formado responde 400 y cualquier otro error responde 500 sin mostrar detalles internos
app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ mensaje: 'Los datos enviados no tienen un formato válido' });
    }
    console.error('Error en el servidor:', error.message);
    res.status(500).json({ mensaje: 'Ocurrió un error en el servidor, intenta de nuevo' });
});

app.listen(puerto, () => {
    console.log(`Servidor activo en http://localhost:${puerto}`);
});
