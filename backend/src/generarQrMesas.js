import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';
import 'dotenv/config';
import { ConexionBD } from './config/ConexionBD.js';
import { MesaRepository } from './repositories/MesaRepository.js';

// Genera una imagen PNG con el QR de cada mesa en la carpeta qr-mesas
const urlApp = process.env.APP_URL || 'http://localhost:5500/index.html';
const carpeta = new URL('../qr-mesas/', import.meta.url);
fs.mkdirSync(carpeta, { recursive: true });

try {
    const lista = await new MesaRepository().listarCodigos();
    for (const mesa of lista) {
        const enlace = `${urlApp}?mesa=${mesa.codigo}`;
        await QRCode.toFile(
            fileURLToPath(new URL(`mesa-${mesa.numero}.png`, carpeta)),
            enlace,
            { width: 400, margin: 2 }
        );
    }
    console.log(`${lista.length} códigos QR generados en backend/qr-mesas`);
} catch (error) {
    console.error('No se pudieron generar los QR:', error.message);
    process.exitCode = 1;
} finally {
    await ConexionBD.obtenerPool().end();
}
