import rateLimit, { ipKeyGenerator } from 'express-rate-limit';

const mensaje = { mensaje: 'Demasiadas peticiones. Espera un momento e intenta de nuevo.' };
const comunes = { windowMs: 60 * 1000, standardHeaders: 'draft-7', legacyHeaders: false, message: mensaje };

// Límite general para toda la API, por dirección IP
export const limiteGeneral = rateLimit({ ...comunes, limit: 300 });

// Ingreso y registro: frena los intentos de adivinar contraseñas
export const limiteIngreso = rateLimit({ ...comunes, limit: 10 });

// Escaneos de QR: los clientes del restaurante comparten el WiFi, por eso el límite es más amplio
export const limiteMesas = rateLimit({ ...comunes, limit: 40 });

// Pedidos: se cuentan por mesa o por cuenta, no por IP, para no bloquear a otras mesas
export const limitePedidos = rateLimit({
    ...comunes,
    limit: 6,
    keyGenerator: (req) => req.body?.tokenMesa || req.headers.authorization || ipKeyGenerator(req.ip)
});
