import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import authRoutes from './routes/auth.routes.js';

const app = express();
const puerto = Number(process.env.PORT) || 3000;

if (!process.env.JWT_SECRET) {
    console.error('Falta JWT_SECRET en el archivo .env');
    process.exit(1);
}

app.use(cors());
app.use(express.json());

app.use('/api/v1/auth', authRoutes);

app.get('/api/v1/estado', (req, res) => {
    res.json({ estado: 'Servidor del Menú Digital activo' });
});

app.listen(puerto, () => {
    console.log(`Servidor activo en http://localhost:${puerto}`);
});
