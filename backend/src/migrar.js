import fs from 'node:fs';
import mysql from 'mysql2/promise';
import 'dotenv/config';

// Aplica a una base ya creada los scripts de database/migraciones, en orden por nombre
const carpeta = new URL('../../database/migraciones/', import.meta.url);
const archivos = fs
    .readdirSync(carpeta)
    .filter(nombre => nombre.endsWith('.sql'))
    .sort();

let conexion;
try {
    conexion = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        multipleStatements: true
    });
    for (const nombre of archivos) {
        await conexion.query(fs.readFileSync(new URL(nombre, carpeta), 'utf8'));
        console.log('Migración aplicada:', nombre);
    }
} catch (error) {
    console.error('No se pudo aplicar la migración:', error.message);
    process.exitCode = 1;
} finally {
    if (conexion) await conexion.end();
}
