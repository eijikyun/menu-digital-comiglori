import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { crearApp } from '../src/app.js';
import { ConexionBD } from '../src/config/ConexionBD.js';

// Pruebas de caracterización de las solicitudes de mesa y de unirse con el código de acceso: fijan los
// códigos HTTP y los mensajes actuales. Usan la base real menu_digital_db con las mesas 3 a 7, que al
// empezar se guardan tal como están y al terminar se dejan igual. Las atenciones que se crean se borran.
// Las mesas se reparten así: 3 solicitud, apertura y unirse; 4 mesa bloqueada; 5 rechazo y espera;
// 6 solicitud vencida; 7 solicitudes al mismo tiempo.

const PREFIJO_CORREO = 'zz.caract.mesas';
const NUMEROS = [3, 4, 5, 6, 7];
const db = ConexionBD.obtenerPool();
const sufijo = randomBytes(3).toString('hex');
const claveTemporal = randomBytes(9).toString('hex');

let servidor;
let base;
let tokenVentas;
let idVentas;
let contadorIp = 0;
let ultimaAtencionAntes = 0;
const mesasAntes = [];
const codigos = {};

/**
 * Devuelve una IP distinta en cada llamada, para no chocar con los límites de peticiones por IP.
 * @returns {string} Dirección falsa para el encabezado X-Forwarded-For
 */
function ipNueva() {
    contadorIp += 1;
    return `10.40.${contadorIp >> 8}.${contadorIp % 256}`;
}

/**
 * Hace una petición a la API de mesas.
 * @param {string} ruta Ruta después de /api/v1/mesas
 * @param {object} [cuerpo] Objeto que se envía como JSON
 * @param {string|null} [token] Token de sesión del personal
 * @returns {Promise<{estado: number, datos: object}>}
 */
async function pedirPost(ruta, cuerpo, token = null) {
    const encabezados = { 'Content-Type': 'application/json', 'X-Forwarded-For': ipNueva() };
    if (token) encabezados.Authorization = `Bearer ${token}`;
    const respuesta = await fetch(`${base}/api/v1/mesas${ruta}`, {
        method: 'POST',
        headers: encabezados,
        body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo)
    });
    return { estado: respuesta.status, datos: await respuesta.json().catch(() => ({})) };
}

/**
 * El cliente escanea el QR de una mesa.
 * @param {string} codigo Código del QR
 * @returns {Promise<{estado: number, datos: object}>}
 */
function solicitar(codigo) {
    return pedirPost(`/${codigo}/solicitud`);
}

/**
 * Un acompañante escribe el código de acceso de la mesa.
 * @param {string} codigo Código del QR
 * @param {unknown} codigoAcceso Código de 4 dígitos
 * @returns {Promise<{estado: number, datos: object}>}
 */
function unirse(codigo, codigoAcceso) {
    return pedirPost(`/${codigo}/unirse`, codigoAcceso === undefined ? undefined : { codigoAcceso });
}

/**
 * Ventas hace una acción sobre una mesa.
 * @param {number} numero Número de la mesa
 * @param {string} accion aprobar, rechazar, liberar o bloquear
 * @param {object} [cuerpo] Cuerpo de la petición
 * @returns {Promise<{estado: number, datos: object}>}
 */
function accionDeVentas(numero, accion, cuerpo) {
    return pedirPost(`/${numero}/${accion}`, cuerpo, tokenVentas);
}

/**
 * Lee la fila de una mesa.
 * @param {number} numero Número de la mesa
 * @returns {Promise<object>}
 */
async function leerMesa(numero) {
    const [filas] = await db.execute('SELECT * FROM mesas WHERE numero = ?', [numero]);
    return filas[0];
}

/**
 * Lee las atenciones de una mesa creadas durante estas pruebas.
 * @param {number} numero Número de la mesa
 * @returns {Promise<object[]>}
 */
async function leerAtenciones(numero) {
    const [filas] = await db.execute(
        `SELECT a.* FROM atenciones_mesa a JOIN mesas m ON m.id_mesa = a.id_mesa
         WHERE m.numero = ? AND a.id_atencion > ? ORDER BY a.id_atencion`,
        [numero, ultimaAtencionAntes]
    );
    return filas;
}

/**
 * Deja las mesas de estas pruebas como estaban y borra las atenciones y el usuario temporal.
 * @returns {Promise<void>}
 */
async function limpiar() {
    const marcas = NUMEROS.map(() => '?').join(', ');
    await db.execute(
        `DELETE FROM atenciones_mesa
         WHERE id_atencion > ? AND id_mesa IN (SELECT id_mesa FROM mesas WHERE numero IN (${marcas}))`,
        [ultimaAtencionAntes, ...NUMEROS]
    );
    for (const mesa of mesasAntes) {
        await db.execute(
            `UPDATE mesas SET estado = ?, codigo_acceso = ?, bloqueada_hasta = ?, intentos_fallidos = ?,
                    bloqueo_codigo_hasta = ? WHERE id_mesa = ?`,
            [
                mesa.estado,
                mesa.codigo_acceso,
                mesa.bloqueada_hasta,
                mesa.intentos_fallidos,
                mesa.bloqueo_codigo_hasta,
                mesa.id_mesa
            ]
        );
    }
    await db.execute('DELETE FROM usuarios WHERE email LIKE ?', [`${PREFIJO_CORREO}.%`]);
}

before(async () => {
    const [ultima] = await db.execute('SELECT COALESCE(MAX(id_atencion), 0) AS maximo FROM atenciones_mesa');
    ultimaAtencionAntes = ultima[0].maximo;
    for (const numero of NUMEROS) {
        const mesa = await leerMesa(numero);
        mesasAntes.push(mesa);
        codigos[numero] = mesa.codigo;
    }
    const app = crearApp();
    app.set('trust proxy', 'loopback');
    servidor = app.listen(0);
    base = `http://localhost:${servidor.address().port}`;

    const email = `${PREFIJO_CORREO}.${sufijo}@pruebas.local`;
    const hash = await bcrypt.hash(claveTemporal, 4);
    const [r] = await db.execute(
        `INSERT INTO usuarios (nombres, apellidos, email, password_hash, id_rol)
         SELECT 'Prueba', 'Temporal', ?, ?, id_rol FROM roles WHERE nombre_rol = 'Ventas'`,
        [email, hash]
    );
    idVentas = r.insertId;
    const respuesta = await fetch(`${base}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ipNueva() },
        body: JSON.stringify({ email, password: claveTemporal })
    });
    tokenVentas = (await respuesta.json()).token;
});

after(async () => {
    await limpiar();
    await new Promise(resolver => servidor.close(resolver));
    await db.end();
});

describe('Solicitar una mesa, códigos que no sirven', () => {
    for (const [descripcion, codigo] of [
        ['demasiado corto', 'abc'],
        ['con mayúsculas', 'ABCDEF123456'],
        ['con letras que no son hexadecimales', 'zzzzzzzzzzzz'],
        ['de 13 caracteres', 'abcdef1234567'],
        ['con símbolos', 'abcdef12345-']
    ]) {
        it(`responde 400 con un código ${descripcion}`, async () => {
            const r = await solicitar(codigo);
            assert.equal(r.estado, 400);
            assert.equal(r.datos.mensaje, 'Código de mesa no válido');
        });
    }

    it('responde 404 con un código que tiene buen formato pero no existe', async () => {
        const r = await solicitar('000000000000');
        assert.equal(r.estado, 404);
        assert.equal(r.datos.mensaje, 'No se reconoció la mesa');
    });
});

describe('Solicitar una mesa libre, mesa ocupada y mesa bloqueada', () => {
    it('crea la solicitud de una mesa libre con 201 y un token', async () => {
        const r = await solicitar(codigos[3]);
        assert.equal(r.estado, 201);
        assert.equal(r.datos.numero, 3);
        assert.equal(r.datos.estado, 'Pendiente');
        assert.match(r.datos.token, /^[a-f0-9]{32}$/);
        assert.deepEqual(Object.keys(r.datos).sort(), ['estado', 'numero', 'token']);
        assert.equal((await leerMesa(3)).estado, 'Solicitada');
        const atenciones = await leerAtenciones(3);
        assert.equal(atenciones.length, 1);
        assert.equal(atenciones[0].estado, 'Pendiente');
        assert.equal(atenciones[0].token, r.datos.token);
    });

    it('avisa que la mesa ya pidió apertura si se vuelve a escanear', async () => {
        const r = await solicitar(codigos[3]);
        assert.equal(r.estado, 200);
        assert.deepEqual(r.datos, {
            numero: 3,
            estado: 'Solicitada',
            mensaje: 'Esta mesa ya pidió apertura. Espera a que Ventas la abra y pide el código a tu acompañante.'
        });
        assert.equal((await leerAtenciones(3)).length, 1);
    });

    it('avisa que la mesa ya está abierta cuando Ventas la aprobó', async () => {
        const aprobada = await accionDeVentas(3, 'aprobar');
        assert.equal(aprobada.estado, 200);
        assert.equal(aprobada.datos.mensaje, 'Mesa 3 abierta');
        assert.match(aprobada.datos.codigoAcceso, /^[0-9]{4}$/);
        const r = await solicitar(codigos[3]);
        assert.equal(r.estado, 200);
        assert.deepEqual(r.datos, {
            numero: 3,
            estado: 'Ocupada',
            mensaje: 'Esta mesa ya está abierta. Escribe el código que tiene tu acompañante.'
        });
        assert.equal((await leerAtenciones(3)).length, 1);
    });

    it('responde 423 con una mesa bloqueada', async () => {
        const bloqueo = await accionDeVentas(4, 'bloquear');
        assert.equal(bloqueo.estado, 200);
        assert.equal(bloqueo.datos.mensaje, 'Mesa 4 bloqueada');
        const r = await solicitar(codigos[4]);
        assert.equal(r.estado, 423);
        assert.equal(r.datos.mensaje, 'Esta mesa no está disponible. Pide ayuda al personal.');
        assert.equal((await leerAtenciones(4)).length, 0);
    });

    it('vuelve a aceptar solicitudes cuando se desbloquea la mesa', async () => {
        const desbloqueo = await accionDeVentas(4, 'bloquear', { bloquear: false });
        assert.equal(desbloqueo.estado, 200);
        assert.equal(desbloqueo.datos.mensaje, 'Mesa 4 disponible');
        assert.equal((await leerMesa(4)).estado, 'Libre');
    });
});

describe('Solicitar una mesa, rechazo, espera, vencimiento y solicitudes al mismo tiempo', () => {
    it('responde 429 si piden la mesa justo después de un rechazo', async () => {
        assert.equal((await solicitar(codigos[5])).estado, 201);
        const rechazo = await accionDeVentas(5, 'rechazar');
        assert.equal(rechazo.estado, 200);
        assert.equal(rechazo.datos.mensaje, 'Solicitud de la mesa 5 rechazada');
        const r = await solicitar(codigos[5]);
        assert.equal(r.estado, 429);
        assert.equal(r.datos.mensaje, 'Espera unos minutos antes de volver a pedir la mesa.');
        assert.equal((await leerAtenciones(5)).length, 1);
    });

    it('una solicitud sin respuesta por más de 10 minutos vence y la mesa se puede pedir de nuevo', async () => {
        const primera = await solicitar(codigos[6]);
        assert.equal(primera.estado, 201);
        await db.execute(`UPDATE atenciones_mesa SET solicitada_en = NOW() - INTERVAL 11 MINUTE WHERE token = ?`, [
            primera.datos.token
        ]);
        const segunda = await solicitar(codigos[6]);
        assert.equal(segunda.estado, 201);
        assert.notEqual(segunda.datos.token, primera.datos.token);
        const atenciones = await leerAtenciones(6);
        assert.deepEqual(
            atenciones.map(a => a.estado),
            ['Vencida', 'Pendiente']
        );
    });

    it('con dos solicitudes al mismo tiempo solo una crea la atención', async () => {
        const [a, b] = await Promise.all([solicitar(codigos[7]), solicitar(codigos[7])]);
        const estados = [a.estado, b.estado].sort();
        assert.deepEqual(estados, [200, 201]);
        const otra = a.estado === 200 ? a : b;
        assert.equal(otra.datos.numero, 7);
        assert.equal(otra.datos.estado, 'Solicitada');
        assert.match(otra.datos.mensaje, /^Esta mesa ya pidió apertura\./);
        assert.equal((await leerAtenciones(7)).length, 1);
    });
});

describe('Unirse a una mesa con el código de acceso', () => {
    const MENSAJE_FORMATO = 'Escribe los 4 dígitos del código de la mesa';
    const MENSAJE_INCORRECTO = 'El código no es correcto';
    let codigoAcceso;
    let codigoErroneo;

    before(async () => {
        codigoAcceso = (await leerMesa(3)).codigo_acceso;
        codigoErroneo = codigoAcceso === '0000' ? '1111' : '0000';
    });

    for (const [descripcion, codigo, codigoDeAcceso] of [
        ['un código de mesa mal formado', 'abc', '1234'],
        ['un código de mesa con mayúsculas', 'ABCDEF123456', '1234'],
        ['un código de acceso de 3 dígitos', '000000000000', '123'],
        ['un código de acceso de 5 dígitos', '000000000000', '12345'],
        ['un código de acceso con letras', '000000000000', 'abcd'],
        ['un código de acceso vacío', '000000000000', ''],
        ['un código de acceso con espacios', '000000000000', ' 123'],
        ['un código de acceso sin enviar', '000000000000', undefined]
    ]) {
        it(`responde 400 con ${descripcion}`, async () => {
            const r = await unirse(codigo, codigoDeAcceso);
            assert.equal(r.estado, 400);
            assert.equal(r.datos.mensaje, MENSAJE_FORMATO);
        });
    }

    it('responde 401 con un código de acceso de 4 dígitos que empieza en cero', async () => {
        const r = await unirse('000000000000', '0123');
        assert.equal(r.estado, 401);
        assert.equal(r.datos.mensaje, MENSAJE_INCORRECTO);
    });

    it('responde 401 si la mesa no existe', async () => {
        const r = await unirse('000000000000', '1234');
        assert.equal(r.estado, 401);
        assert.equal(r.datos.mensaje, MENSAJE_INCORRECTO);
    });

    it('responde 401 sin contar el intento si la mesa no está ocupada', async () => {
        const solicitada = await unirse(codigos[7], '1234');
        assert.equal(solicitada.estado, 401);
        assert.equal(solicitada.datos.mensaje, MENSAJE_INCORRECTO);
        const libre = await unirse(codigos[4], '1234');
        assert.equal(libre.estado, 401);
        assert.equal((await leerMesa(7)).intentos_fallidos, 0);
        assert.equal((await leerMesa(4)).intentos_fallidos, 0);
    });

    it('responde 401 y cuenta el intento si el código es incorrecto', async () => {
        const r = await unirse(codigos[3], codigoErroneo);
        assert.equal(r.estado, 401);
        assert.equal(r.datos.mensaje, MENSAJE_INCORRECTO);
        assert.equal((await leerMesa(3)).intentos_fallidos, 1);
    });

    it('con el código correcto responde 200 con el token de la mesa y reinicia los intentos', async () => {
        const r = await unirse(codigos[3], codigoAcceso);
        assert.equal(r.estado, 200);
        assert.equal(r.datos.numero, 3);
        assert.equal(r.datos.estado, 'Aprobada');
        assert.equal(r.datos.codigoAcceso, codigoAcceso);
        const atenciones = await leerAtenciones(3);
        assert.equal(r.datos.token, atenciones[0].token);
        assert.equal((await leerMesa(3)).intentos_fallidos, 0);
    });

    it('con el token recibido se consulta la atención aprobada', async () => {
        const unido = await unirse(codigos[3], codigoAcceso);
        const respuesta = await fetch(`${base}/api/v1/mesas/atencion/${unido.datos.token}`);
        assert.equal(respuesta.status, 200);
        assert.deepEqual(await respuesta.json(), { numero: 3, estado: 'Aprobada', codigoAcceso });
    });

    it('bloquea el código después de 5 intentos fallidos aunque luego sea el correcto', async () => {
        for (let i = 0; i < 5; i += 1) {
            const r = await unirse(codigos[3], codigoErroneo);
            assert.equal(r.estado, 401);
            assert.equal(r.datos.mensaje, MENSAJE_INCORRECTO);
        }
        const mesa = await leerMesa(3);
        assert.equal(mesa.intentos_fallidos, 0);
        assert.ok(mesa.bloqueo_codigo_hasta > new Date());
        const bloqueado = await unirse(codigos[3], codigoAcceso);
        assert.equal(bloqueado.estado, 429);
        assert.equal(bloqueado.datos.mensaje, 'Demasiados intentos. Pide ayuda al personal.');
        const erroneo = await unirse(codigos[3], codigoErroneo);
        assert.equal(erroneo.estado, 429);
        assert.equal(erroneo.datos.mensaje, 'Demasiados intentos. Pide ayuda al personal.');
    });

    it('al aprobar de nuevo la mesa, Ventas le quita el bloqueo del código', async () => {
        assert.equal((await accionDeVentas(3, 'liberar')).estado, 200);
        assert.equal((await solicitar(codigos[3])).estado, 201);
        const aprobada = await accionDeVentas(3, 'aprobar');
        assert.equal(aprobada.estado, 200);
        const r = await unirse(codigos[3], aprobada.datos.codigoAcceso);
        assert.equal(r.estado, 200);
        assert.equal(r.datos.estado, 'Aprobada');
    });

    it('guarda a quien aprobó la mesa en la atención', async () => {
        const atenciones = await leerAtenciones(3);
        assert.equal(atenciones.at(-1).id_usuario, idVentas);
    });
});
