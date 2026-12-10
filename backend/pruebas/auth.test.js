import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { crearApp } from '../src/app.js';
import { ConexionBD } from '../src/config/ConexionBD.js';

// Pruebas de caracterización del registro de clientes: fijan los códigos HTTP y los mensajes actuales.
// Usan la base real menu_digital_db con usuarios temporales que se borran al terminar.
// Todos los correos creados empiezan por PREFIJO para poder limpiarlos sin tocar los usuarios reales.

const PREFIJO = 'zz.caract.auth';
const db = ConexionBD.obtenerPool();
const sufijo = randomBytes(3).toString('hex');
const claveTemporal = randomBytes(9).toString('hex');

let servidor;
let base;
let contadorIp = 0;

/**
 * Borra de la base los usuarios temporales de estas pruebas.
 * @returns {Promise<void>}
 */
async function limpiar() {
    await db.execute('DELETE FROM usuarios WHERE email LIKE ?', [`${PREFIJO}.%`]);
}

/**
 * Hace una petición a la API de pruebas con una IP distinta, para no chocar con el límite de ingreso.
 * @param {string} metodo GET o POST
 * @param {string} ruta Ruta después de /api/v1/auth
 * @param {object} [cuerpo] Objeto que se envía como JSON
 * @param {string} [token] Token de sesión
 * @returns {Promise<{estado: number, datos: object}>}
 */
async function llamar(metodo, ruta, cuerpo, token) {
    contadorIp += 1;
    const encabezados = {
        'Content-Type': 'application/json',
        'X-Forwarded-For': `10.20.${contadorIp >> 8}.${contadorIp % 256}`
    };
    if (token) encabezados.Authorization = `Bearer ${token}`;
    const respuesta = await fetch(`${base}/api/v1/auth${ruta}`, {
        method: metodo,
        headers: encabezados,
        body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo)
    });
    return { estado: respuesta.status, datos: await respuesta.json().catch(() => ({})) };
}

/**
 * Datos válidos de un registro, con un correo distinto en cada llamada.
 * @param {object} [cambios] Campos que se quieren cambiar
 * @returns {object} Cuerpo del registro
 */
let contador = 0;
function datosValidos(cambios = {}) {
    contador += 1;
    return {
        nombres: 'Prueba',
        apellidos: 'Temporal',
        email: `${PREFIJO}.${sufijo}.${contador}@pruebas.local`,
        telefono: '3001234567',
        password: claveTemporal,
        ...cambios
    };
}

before(async () => {
    await limpiar();
    const app = crearApp();
    app.set('trust proxy', 'loopback');
    servidor = app.listen(0);
    base = `http://localhost:${servidor.address().port}`;
});

after(async () => {
    await limpiar();
    await new Promise(resolver => servidor.close(resolver));
    await db.end();
});

describe('Registro de clientes, validaciones en error', () => {
    const MENSAJE_NOMBRES = 'Escribe tus nombres, solo letras';
    const MENSAJE_APELLIDOS = 'Escribe tus apellidos, solo letras';
    const MENSAJE_CORREO = 'El correo no es válido';
    const MENSAJE_CELULAR = 'El celular debe tener 10 dígitos y empezar por 3';
    const MENSAJE_CLAVE = 'La contraseña debe tener al menos 8 caracteres';

    const casos = [
        ['nombres vacíos', { nombres: '' }, MENSAJE_NOMBRES],
        ['nombres solo con espacios', { nombres: '   ' }, MENSAJE_NOMBRES],
        ['nombres de un solo carácter', { nombres: 'A' }, MENSAJE_NOMBRES],
        ['nombres con números', { nombres: 'Ana1' }, MENSAJE_NOMBRES],
        ['nombres con símbolos', { nombres: 'Ana<b>' }, MENSAJE_NOMBRES],
        ['nombres de más de 50 caracteres', { nombres: 'A'.repeat(51) }, MENSAJE_NOMBRES],
        ['nombres que no son texto', { nombres: { a: 1 } }, MENSAJE_NOMBRES],
        ['nombres ausentes', { nombres: undefined }, MENSAJE_NOMBRES],
        ['apellidos vacíos', { apellidos: '' }, MENSAJE_APELLIDOS],
        ['apellidos de un solo carácter', { apellidos: 'B' }, MENSAJE_APELLIDOS],
        ['apellidos con números', { apellidos: 'Perez2' }, MENSAJE_APELLIDOS],
        ['apellidos de más de 50 caracteres', { apellidos: 'B'.repeat(51) }, MENSAJE_APELLIDOS],
        ['apellidos ausentes', { apellidos: undefined }, MENSAJE_APELLIDOS],
        ['correo vacío', { email: '' }, MENSAJE_CORREO],
        ['correo sin arroba', { email: 'sin-arroba.com' }, MENSAJE_CORREO],
        ['correo sin dominio', { email: 'alguien@' }, MENSAJE_CORREO],
        ['correo con extensión de un carácter', { email: 'a@b.c' }, MENSAJE_CORREO],
        ['correo con espacios dentro', { email: 'ana perez@pruebas.local' }, MENSAJE_CORREO],
        ['correo de más de 150 caracteres', { email: `${'a'.repeat(145)}@x.com` }, MENSAJE_CORREO],
        ['correo ausente', { email: undefined }, MENSAJE_CORREO],
        ['celular vacío', { telefono: '' }, MENSAJE_CELULAR],
        ['celular que no empieza por 3', { telefono: '2001234567' }, MENSAJE_CELULAR],
        ['celular de 9 dígitos', { telefono: '300123456' }, MENSAJE_CELULAR],
        ['celular de 11 dígitos', { telefono: '30012345678' }, MENSAJE_CELULAR],
        ['celular con letras', { telefono: '300123456a' }, MENSAJE_CELULAR],
        ['celular ausente', { telefono: undefined }, MENSAJE_CELULAR],
        ['contraseña vacía', { password: '' }, MENSAJE_CLAVE],
        ['contraseña de 7 caracteres', { password: '1234567' }, MENSAJE_CLAVE],
        ['contraseña ausente', { password: undefined }, MENSAJE_CLAVE]
    ];

    for (const [descripcion, cambios, mensaje] of casos) {
        it(`responde 400 con ${descripcion}`, async () => {
            const datos = datosValidos(cambios);
            const r = await llamar('POST', '/registro', datos);
            assert.equal(r.estado, 400);
            assert.equal(r.datos.mensaje, mensaje);
            const [filas] = await db.execute('SELECT id_usuario FROM usuarios WHERE email = ?', [datos.email ?? '']);
            assert.equal(filas.length, 0);
        });
    }

    it('sin cuerpo responde 400 con el mensaje de los nombres', async () => {
        const r = await llamar('POST', '/registro');
        assert.equal(r.estado, 400);
        assert.equal(r.datos.mensaje, MENSAJE_NOMBRES);
    });

    it('revisa los campos en orden: nombres, apellidos, correo, celular y contraseña', async () => {
        const todoMal = { nombres: '1', apellidos: '2', email: 'x', telefono: '3', password: '4' };
        assert.equal((await llamar('POST', '/registro', todoMal)).datos.mensaje, MENSAJE_NOMBRES);
        const sinNombres = { ...todoMal, nombres: 'Ana' };
        assert.equal((await llamar('POST', '/registro', sinNombres)).datos.mensaje, MENSAJE_APELLIDOS);
        const sinApellidos = { ...sinNombres, apellidos: 'Perez' };
        assert.equal((await llamar('POST', '/registro', sinApellidos)).datos.mensaje, MENSAJE_CORREO);
        const sinCorreo = { ...sinApellidos, email: 'ana@pruebas.local' };
        assert.equal((await llamar('POST', '/registro', sinCorreo)).datos.mensaje, MENSAJE_CELULAR);
        const sinCelular = { ...sinCorreo, telefono: '3001234567' };
        assert.equal((await llamar('POST', '/registro', sinCelular)).datos.mensaje, MENSAJE_CLAVE);
    });
});

describe('Registro de clientes, correo repetido y registro correcto', () => {
    it('registra al cliente y devuelve 201 con la sesión iniciada', async () => {
        const datos = datosValidos({ nombres: '  Prueba Uno  ', apellidos: ' Temporal ' });
        const r = await llamar('POST', '/registro', datos);
        assert.equal(r.estado, 201);
        assert.equal(r.datos.usuario.nombre, 'Prueba Uno');
        assert.equal(r.datos.usuario.rol, 'Cliente');
        assert.ok(Number.isInteger(r.datos.usuario.id));
        const sesion = jwt.verify(r.datos.token, process.env.JWT_SECRET);
        assert.equal(sesion.id, r.datos.usuario.id);
        assert.equal(sesion.rol, 'Cliente');
        assert.deepEqual(Object.keys(r.datos).sort(), ['token', 'usuario']);
    });

    it('guarda los datos limpios y la contraseña cifrada', async () => {
        const datos = datosValidos({
            nombres: '  Prueba Dos  ',
            apellidos: ' Temporal ',
            email: `  ${PREFIJO}.${sufijo}.MAYUS@Pruebas.Local  `,
            telefono: ' 3109876543 '
        });
        const r = await llamar('POST', '/registro', datos);
        assert.equal(r.estado, 201);
        const [filas] = await db.execute(
            `SELECT u.nombres, u.apellidos, u.email, u.telefono, u.password_hash, u.activo, r.nombre_rol
             FROM usuarios u JOIN roles r ON r.id_rol = u.id_rol WHERE u.id_usuario = ?`,
            [r.datos.usuario.id]
        );
        assert.equal(filas.length, 1);
        assert.equal(filas[0].nombres, 'Prueba Dos');
        assert.equal(filas[0].apellidos, 'Temporal');
        assert.equal(filas[0].email, `${PREFIJO}.${sufijo}.mayus@pruebas.local`);
        assert.equal(filas[0].telefono, '3109876543');
        assert.equal(filas[0].nombre_rol, 'Cliente');
        assert.equal(filas[0].activo, 1);
        assert.notEqual(filas[0].password_hash, claveTemporal);
        assert.ok(await bcrypt.compare(claveTemporal, filas[0].password_hash));
    });

    it('permite entrar después con el correo y la contraseña del registro', async () => {
        const datos = datosValidos({ password: '12345678' });
        await llamar('POST', '/registro', datos);
        const r = await llamar('POST', '/login', { email: datos.email, password: '12345678' });
        assert.equal(r.estado, 200);
        assert.equal(r.datos.mensaje, 'Autenticación satisfactoria');
        assert.equal(r.datos.usuario.rol, 'Cliente');
        const mala = await llamar('POST', '/login', { email: datos.email, password: '87654321' });
        assert.equal(mala.estado, 401);
        assert.equal(mala.datos.mensaje, 'Error en la autenticación: correo o contraseña incorrectos');
        const perfil = await llamar('GET', '/perfil', undefined, r.datos.token);
        assert.equal(perfil.estado, 200);
        assert.equal(perfil.datos.usuario.rol, 'Cliente');
    });

    it('responde 409 si el correo ya existe', async () => {
        const datos = datosValidos();
        assert.equal((await llamar('POST', '/registro', datos)).estado, 201);
        const r = await llamar('POST', '/registro', datos);
        assert.equal(r.estado, 409);
        assert.equal(r.datos.mensaje, 'Ya existe una cuenta con ese correo');
        const [filas] = await db.execute('SELECT id_usuario FROM usuarios WHERE email = ?', [datos.email]);
        assert.equal(filas.length, 1);
    });

    it('responde 409 si el correo solo cambia en mayúsculas o espacios', async () => {
        const datos = datosValidos();
        assert.equal((await llamar('POST', '/registro', datos)).estado, 201);
        const repetido = { ...datos, email: `  ${datos.email.toUpperCase()}  ` };
        const r = await llamar('POST', '/registro', repetido);
        assert.equal(r.estado, 409);
        assert.equal(r.datos.mensaje, 'Ya existe una cuenta con ese correo');
    });

    it('responde 409 con el correo de una cuenta que no es de cliente', async () => {
        const datos = datosValidos();
        const [r] = await db.execute(
            `INSERT INTO usuarios (nombres, apellidos, email, password_hash, id_rol)
             SELECT 'Prueba', 'Temporal', ?, 'no-sirve', id_rol FROM roles WHERE nombre_rol = 'Ventas'`,
            [datos.email]
        );
        assert.ok(r.insertId > 0);
        const respuesta = await llamar('POST', '/registro', datos);
        assert.equal(respuesta.estado, 409);
        assert.equal(respuesta.datos.mensaje, 'Ya existe una cuenta con ese correo');
    });

    it('acepta una contraseña de exactamente 8 caracteres', async () => {
        const r = await llamar('POST', '/registro', datosValidos({ password: 'abcd1234' }));
        assert.equal(r.estado, 201);
    });
});
