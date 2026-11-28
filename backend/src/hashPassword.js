import bcrypt from 'bcryptjs';

// Genera el hash de una contraseña para guardarlo en la tabla usuarios
// Uso: npm run hash -- "contraseña"
const clave = process.argv[2];
if (!clave) {
    console.log('Uso: npm run hash -- "contraseña"');
    process.exit(1);
}
console.log(bcrypt.hashSync(clave, 10));
