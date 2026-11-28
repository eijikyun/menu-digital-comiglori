import fs from 'node:fs';
import mysql from 'mysql2/promise';
import 'dotenv/config';

// Crea la base de datos menu_digital_db ejecutando database/menu_digital_db.sql
const script = fs.readFileSync(new URL('../../database/menu_digital_db.sql', import.meta.url), 'utf8');

let conexion;
try {
    conexion = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        multipleStatements: true
    });
    const [resultados] = await conexion.query(script);
    console.log('Base de datos creada.');
    console.table(resultados[resultados.length - 1]);
} catch (error) {
    console.error('No se pudo crear la base de datos:', error.message);
    process.exitCode = 1;
} finally {
    if (conexion) await conexion.end();
}
