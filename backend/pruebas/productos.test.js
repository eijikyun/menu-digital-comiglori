import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { crearApp } from '../src/app.js';
import { ConexionBD } from '../src/config/ConexionBD.js';

// Pruebas del módulo de productos: RF-06 registrar, RF-07 actualizar el stock y RF-08 inhabilitar (HU-05).
// Usan la base real menu_digital_db con usuarios y productos temporales que se borran al terminar.
// El nombre de todo lo que se crea empieza por PREFIJO para poder limpiarlo sin tocar el menú.

const PREFIJO = 'ZZ Prueba';
const db = ConexionBD.obtenerPool();

let servidor;
let base;
let tokenAdmin;
let tokenVentas;
let tokenCliente;
let idAdmin;
let correoAdmin;
let correoVentas;
const idsUsuarios = [];
const correos = {};
const claveTemporal = randomBytes(9).toString('hex');
const sufijo = randomBytes(3).toString('hex');

/**
 * Hace una petición a la API de pruebas.
 * @param {string} metodo GET, POST, PUT, PATCH o DELETE
 * @param {string} ruta Ruta después de /api/v1/productos
 * @param {object|string} [cuerpo] Objeto que se envía como JSON, o texto crudo
 * @param {string|null} [token] Token de sesión, o null para ir sin sesión
 * @returns {Promise<{estado: number, datos: object}>}
 */
async function llamar(metodo, ruta, cuerpo, token = tokenAdmin) {
    const encabezados = { 'Content-Type': 'application/json' };
    if (token) encabezados.Authorization = `Bearer ${token}`;
    const respuesta = await fetch(`${base}/api/v1/productos${ruta}`, {
        method: metodo,
        headers: encabezados,
        body: cuerpo === undefined ? undefined : (typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo))
    });
    return { estado: respuesta.status, datos: await respuesta.json().catch(() => ({})) };
}

/**
 * Crea un usuario temporal con un rol y devuelve su token de ingreso real.
 * @param {string} rol Nombre del rol
 * @returns {Promise<{token: string, id: number}>}
 */
async function crearUsuario(rol) {
    const email = `${rol.toLowerCase()}.${sufijo}@pruebas.local`;
    correos[rol] = email;
    const hash = await bcrypt.hash(claveTemporal, 4);
    const [r] = await db.execute(
        `INSERT INTO usuarios (nombres, apellidos, email, password_hash, id_rol)
         SELECT 'Prueba', 'Temporal', ?, ?, id_rol FROM roles WHERE nombre_rol = ?`,
        [email, hash, rol]
    );
    idsUsuarios.push(r.insertId);
    const respuesta = await fetch(`${base}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: claveTemporal })
    });
    return { token: (await respuesta.json()).token, id: r.insertId };
}

/** Datos válidos de un producto, con un nombre distinto en cada llamada. */
let contador = 0;
function productoValido(cambios = {}) {
    contador += 1;
    return {
        nombre: `${PREFIJO} ${sufijo} ${contador}`,
        descripcion: 'Producto creado por las pruebas',
        subcategoria: 'Pruebas',
        tipo: 'Simple',
        precio: 4500,
        stock: 10,
        imagen: './assets/productos/arepa-simple.jpg',
        idCategoria: 1,
        ...cambios
    };
}

before(async () => {
    servidor = crearApp().listen(0);
    base = `http://localhost:${servidor.address().port}`;
    const admin = await crearUsuario('Administrador');
    tokenAdmin = admin.token;
    idAdmin = admin.id;
    tokenVentas = (await crearUsuario('Ventas')).token;
    tokenCliente = (await crearUsuario('Cliente')).token;
    correoAdmin = correos.Administrador;
    correoVentas = correos.Ventas;
});

after(async () => {
    await db.execute('DELETE FROM pedidos WHERE nombre_cliente = ?', [`${PREFIJO} cliente`]);
    await db.execute('DELETE FROM productos WHERE nombre_producto LIKE ?', [`${PREFIJO}%`]);
    for (const id of idsUsuarios) {
        await db.execute('DELETE FROM usuarios WHERE id_usuario = ?', [id]);
    }
    await new Promise(resolver => servidor.close(resolver));
    await db.end();
});

describe('Acceso a la gestión de productos', () => {
    it('rechaza con 401 al que no tiene sesión', async () => {
        const r = await llamar('POST', '', productoValido(), null);
        assert.equal(r.estado, 401);
    });

    it('rechaza con 403 a un usuario que no es Administrador', async () => {
        const r = await llamar('POST', '', productoValido(), tokenVentas);
        assert.equal(r.estado, 403);
    });

    it('rechaza con 401 un token inventado', async () => {
        const r = await llamar('POST', '', productoValido(), 'token.falso.123');
        assert.equal(r.estado, 401);
    });

    it('rechaza con 400 un JSON mal formado', async () => {
        const r = await llamar('POST', '', '{"nombre": ');
        assert.equal(r.estado, 400);
    });
});

describe('RF-06 Registrar un producto, datos erróneos', () => {
    const casos = [
        ['nombre vacío', { nombre: '' }, 'nombre'],
        ['nombre de un solo carácter', { nombre: 'A' }, 'nombre'],
        ['nombre con una etiqueta HTML', { nombre: '<script>alert(1)</script>' }, 'nombre'],
        ['nombre de más de 100 caracteres', { nombre: 'A'.repeat(101) }, 'nombre'],
        ['precio en cero', { precio: 0 }, 'precio'],
        ['precio negativo', { precio: -500 }, 'precio'],
        ['precio con letras', { precio: 'abc' }, 'precio'],
        ['precio con decimales', { precio: 12.5 }, 'precio'],
        ['precio por encima del máximo', { precio: 2000000 }, 'precio'],
        ['precio vacío', { precio: '' }, 'precio'],
        ['stock negativo', { stock: -1 }, 'stock'],
        ['stock con letras', { stock: 'diez' }, 'stock'],
        ['stock con decimales', { stock: 2.5 }, 'stock'],
        ['tipo que no existe', { tipo: 'Postre' }, 'tipo'],
        ['categoría que no existe', { idCategoria: 999 }, 'idCategoria'],
        ['categoría con letras', { idCategoria: 'uno' }, 'idCategoria'],
        ['imagen vacía', { imagen: '' }, 'imagen'],
        ['imagen fuera de la carpeta del menú', { imagen: '../../.env' }, 'imagen'],
        ['descripción de más de 255 caracteres', { descripcion: 'x'.repeat(256) }, 'descripcion']
    ];

    for (const [nombre, cambios, campo] of casos) {
        it(`responde 400 con ${nombre}`, async () => {
            const r = await llamar('POST', '', productoValido(cambios));
            assert.equal(r.estado, 400);
            assert.ok(r.datos.errores[campo], `Debía indicar el error del campo ${campo}`);
            assert.ok(r.datos.mensaje);
        });
    }

    it('no guarda nada cuando hay datos erróneos', async () => {
        const nombre = `${PREFIJO} ${sufijo} no debe existir`;
        await llamar('POST', '', productoValido({ nombre, precio: -1 }));
        const [filas] = await db.execute('SELECT 1 FROM productos WHERE nombre_producto = ?', [nombre]);
        assert.equal(filas.length, 0);
    });

    it('crea el producto con datos válidos y lo deja activo', async () => {
        const datos = productoValido();
        const r = await llamar('POST', '', datos);
        assert.equal(r.estado, 201);
        assert.equal(r.datos.producto.nombre, datos.nombre);
        assert.equal(r.datos.producto.precio, 4500);
        assert.equal(r.datos.producto.activo, true);
        assert.equal(r.datos.producto.categoria, 'Arepas');
    });

    it('acepta precio y stock escritos como texto, como llegan de un formulario', async () => {
        const r = await llamar('POST', '', productoValido({ precio: '3200', stock: '7' }));
        assert.equal(r.estado, 201);
        assert.equal(r.datos.producto.stock, 7);
    });

    it('responde 409 si el nombre ya existe, aunque cambien las mayúsculas', async () => {
        const datos = productoValido();
        assert.equal((await llamar('POST', '', datos)).estado, 201);
        const r = await llamar('POST', '', { ...datos, nombre: datos.nombre.toUpperCase() });
        assert.equal(r.estado, 409);
        assert.ok(r.datos.errores.nombre);
    });
});

describe('Consulta del menú', () => {
    it('lista los productos activos sin pedir sesión', async () => {
        const r = await llamar('GET', '', undefined, null);
        assert.equal(r.estado, 200);
        assert.ok(r.datos.productos.length >= 13);
        assert.ok(r.datos.productos.every(p => p.activo));
    });

    it('filtra por texto', async () => {
        const r = await llamar('GET', '?q=arepa', undefined, null);
        assert.equal(r.estado, 200);
        assert.ok(r.datos.productos.length > 0);
        assert.ok(r.datos.productos.every(p => p.nombre.toLowerCase().includes('arepa')));
    });

    it('filtra por categoría', async () => {
        const r = await llamar('GET', '?categoria=2', undefined, null);
        assert.ok(r.datos.productos.length > 0);
        assert.ok(r.datos.productos.every(p => p.categoria === 'Bebidas'));
    });

    it('un texto sin coincidencias devuelve la lista vacía', async () => {
        const r = await llamar('GET', '?q=zzzzzz', undefined, null);
        assert.equal(r.estado, 200);
        assert.deepEqual(r.datos.productos, []);
    });

    it('trata el signo % como texto y no como comodín', async () => {
        const r = await llamar('GET', '?q=%25', undefined, null);
        assert.deepEqual(r.datos.productos, []);
    });

    it('una categoría que no existe devuelve la lista vacía', async () => {
        const r = await llamar('GET', '?categoria=999', undefined, null);
        assert.equal(r.estado, 200);
        assert.deepEqual(r.datos.productos, []);
    });

    it('responde 400 si la categoría no es un número', async () => {
        const r = await llamar('GET', '?categoria=abc', undefined, null);
        assert.equal(r.estado, 400);
    });

    it('responde 404 si el producto no existe y 400 si el identificador no es válido', async () => {
        assert.equal((await llamar('GET', '/999999', undefined, null)).estado, 404);
        assert.equal((await llamar('GET', '/abc', undefined, null)).estado, 400);
        assert.equal((await llamar('GET', '/-4', undefined, null)).estado, 400);
    });

    it('todos los productos del menú tienen una imagen que el formulario puede elegir', async () => {
        const imagenes = (await llamar('GET', '/imagenes')).datos.imagenes;
        const lista = (await llamar('GET', '/gestion')).datos.productos;
        for (const producto of lista) {
            assert.ok(imagenes.includes(producto.imagen), `${producto.nombre} usa ${producto.imagen}`);
        }
    });

    it('la lista de gestión pide sesión de Administrador', async () => {
        assert.equal((await llamar('GET', '/gestion', undefined, null)).estado, 401);
        assert.equal((await llamar('GET', '/gestion', undefined, tokenVentas)).estado, 403);
        assert.equal((await llamar('GET', '/gestion')).estado, 200);
    });
});

describe('RF-07 Actualizar el stock, datos erróneos', () => {
    let id;
    before(async () => {
        id = (await llamar('POST', '', productoValido({ stock: 10 }))).datos.producto.id;
    });

    it('suma unidades con delta', async () => {
        const r = await llamar('PATCH', `/${id}/stock`, { delta: 5 });
        assert.equal(r.estado, 200);
        assert.equal(r.datos.producto.stock, 15);
    });

    it('resta unidades con delta negativo', async () => {
        const r = await llamar('PATCH', `/${id}/stock`, { delta: -3 });
        assert.equal(r.datos.producto.stock, 12);
    });

    it('responde 409 si el stock quedaría por debajo de cero y no lo cambia', async () => {
        const r = await llamar('PATCH', `/${id}/stock`, { delta: -999 });
        assert.equal(r.estado, 409);
        const actual = await llamar('GET', `/${id}`, undefined, null);
        assert.equal(actual.datos.producto.stock, 12);
    });

    it('responde 400 con un cambio de cero unidades', async () => {
        const r = await llamar('PATCH', `/${id}/stock`, { delta: 0 });
        assert.equal(r.estado, 400);
        assert.ok(r.datos.errores.stock);
    });

    it('responde 400 con un delta que no es número', async () => {
        assert.equal((await llamar('PATCH', `/${id}/stock`, { delta: 'abc' })).estado, 400);
    });

    it('responde 400 si se envían delta y stock a la vez o ninguno', async () => {
        assert.equal((await llamar('PATCH', `/${id}/stock`, { delta: 1, stock: 5 })).estado, 400);
        assert.equal((await llamar('PATCH', `/${id}/stock`, {})).estado, 400);
    });

    it('responde 400 con un stock negativo o con decimales', async () => {
        assert.equal((await llamar('PATCH', `/${id}/stock`, { stock: -3 })).estado, 400);
        assert.equal((await llamar('PATCH', `/${id}/stock`, { stock: 2.5 })).estado, 400);
    });

    it('fija el stock con un valor exacto', async () => {
        const r = await llamar('PATCH', `/${id}/stock`, { stock: 3 });
        assert.equal(r.datos.producto.stock, 3);
    });

    it('responde 404 si el producto no existe', async () => {
        assert.equal((await llamar('PATCH', '/999999/stock', { delta: 1 })).estado, 404);
    });
});

describe('RF-08 Inhabilitar un producto, datos erróneos', () => {
    let id;
    before(async () => {
        id = (await llamar('POST', '', productoValido())).datos.producto.id;
    });

    it('inhabilita el producto y desaparece del menú público', async () => {
        const r = await llamar('PATCH', `/${id}/estado`, { activo: false });
        assert.equal(r.estado, 200);
        assert.equal(r.datos.producto.activo, false);
        assert.equal((await llamar('GET', `/${id}`, undefined, null)).estado, 404);
        const publica = await llamar('GET', '', undefined, null);
        assert.ok(!publica.datos.productos.some(p => p.id === id));
    });

    it('el Administrador sigue viéndolo en la lista de gestión', async () => {
        const r = await llamar('GET', '/gestion?estado=inactivos');
        assert.ok(r.datos.productos.some(p => p.id === id));
    });

    it('responde 400 con un estado que no es verdadero ni falso', async () => {
        assert.equal((await llamar('PATCH', `/${id}/estado`, { activo: 'quizás' })).estado, 400);
        assert.equal((await llamar('PATCH', `/${id}/estado`, {})).estado, 400);
    });

    it('vuelve a habilitar el producto', async () => {
        const r = await llamar('PATCH', `/${id}/estado`, { activo: true });
        assert.equal(r.datos.producto.activo, true);
        assert.equal((await llamar('GET', `/${id}`, undefined, null)).estado, 200);
    });

    it('un producto inhabilitado no se puede pedir', async () => {
        await llamar('PATCH', `/${id}/estado`, { activo: false });
        const respuesta = await fetch(`${base}/api/v1/pedidos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenCliente}` },
            body: JSON.stringify({ tipo: 'Recoger', lineas: [{ idProducto: id, cantidad: 1 }] })
        });
        assert.equal(respuesta.status, 400);
        assert.match((await respuesta.json()).mensaje, /ya no está disponible/);
    });
});

describe('Actualizar un producto', () => {
    let producto;
    let otro;
    before(async () => {
        producto = (await llamar('POST', '', productoValido())).datos.producto;
        otro = (await llamar('POST', '', productoValido())).datos.producto;
    });

    it('cambia los datos con datos válidos', async () => {
        const r = await llamar('PUT', `/${producto.id}`, { ...producto, precio: 6000, descripcion: 'Nueva' });
        assert.equal(r.estado, 200);
        assert.equal(r.datos.producto.precio, 6000);
        assert.equal(r.datos.producto.descripcion, 'Nueva');
    });

    it('permite guardar el producto con su mismo nombre', async () => {
        const r = await llamar('PUT', `/${producto.id}`, { ...producto });
        assert.equal(r.estado, 200);
    });

    it('responde 409 si el nombre ya lo tiene otro producto', async () => {
        const r = await llamar('PUT', `/${producto.id}`, { ...producto, nombre: otro.nombre });
        assert.equal(r.estado, 409);
    });

    it('responde 400 con un precio negativo y no cambia el producto', async () => {
        const antes = await llamar('GET', `/${producto.id}`, undefined, null);
        const r = await llamar('PUT', `/${producto.id}`, { ...producto, precio: -1 });
        assert.equal(r.estado, 400);
        const despues = await llamar('GET', `/${producto.id}`, undefined, null);
        assert.equal(despues.datos.producto.precio, antes.datos.producto.precio);
    });

    it('responde 404 si el producto no existe', async () => {
        assert.equal((await llamar('PUT', '/999999', productoValido())).estado, 404);
    });
});

describe('Eliminar un producto', () => {
    it('borra un producto que nunca se vendió', async () => {
        const id = (await llamar('POST', '', productoValido())).datos.producto.id;
        assert.equal((await llamar('DELETE', `/${id}`)).estado, 200);
        assert.equal((await llamar('GET', `/${id}`, undefined, null)).estado, 404);
    });

    it('responde 409 si el producto ya tiene ventas y lo deja intacto', async () => {
        const id = (await llamar('POST', '', productoValido())).datos.producto.id;
        const [pedido] = await db.execute(
            `INSERT INTO pedidos (tipo_pedido, id_cliente, nombre_cliente, total)
             VALUES ('Recoger', ?, ?, 4500)`,
            [idAdmin, `${PREFIJO} cliente`]
        );
        await db.execute(
            `INSERT INTO detalle_pedidos (id_pedido, id_producto, cantidad, precio_unitario, subtotal)
             VALUES (?, ?, 1, 4500, 4500)`,
            [pedido.insertId, id]
        );

        const r = await llamar('DELETE', `/${id}`);
        assert.equal(r.estado, 409);
        assert.equal((await llamar('GET', `/${id}`, undefined, null)).estado, 200);
    });

    it('responde 404 si no existe y 400 con un identificador inválido', async () => {
        assert.equal((await llamar('DELETE', '/999999')).estado, 404);
        assert.equal((await llamar('DELETE', '/abc')).estado, 400);
    });
});

/**
 * Envía un formulario HTML a las páginas del servidor, como lo hace el navegador con POST.
 * @param {string} ruta Ruta completa, por ejemplo /gestion/ingreso
 * @param {object} campos Pares nombre y valor del formulario
 * @param {string} [cookie] Cookie de sesión si ya se ingresó
 * @returns {Promise<{estado: number, cabeceras: Headers, texto: string}>}
 */
async function enviarFormulario(ruta, campos, cookie = '') {
    const respuesta = await fetch(`${base}${ruta}`, {
        method: 'POST',
        redirect: 'manual',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', Cookie: cookie },
        body: new URLSearchParams(campos).toString()
    });
    return { estado: respuesta.status, cabeceras: respuesta.headers, texto: await respuesta.text() };
}

describe('Páginas del servidor con EJS, ingreso y formularios POST', () => {
    let cookieAdmin;

    it('el ingreso con campos vacíos responde 400 con su mensaje', async () => {
        const r = await enviarFormulario('/gestion/ingreso', { email: '', password: '' });
        assert.equal(r.estado, 400);
        assert.match(r.texto, /Escribe el correo y la contraseña/);
    });

    it('el ingreso con un correo mal escrito responde 401 sin dar pistas', async () => {
        const r = await enviarFormulario('/gestion/ingreso', { email: 'sin-arroba', password: 'cualquiera1' });
        assert.equal(r.estado, 401);
        assert.match(r.texto, /Correo o contraseña incorrectos/);
    });

    it('el ingreso con una contraseña equivocada responde 401', async () => {
        const r = await enviarFormulario('/gestion/ingreso', { email: correoAdmin, password: 'equivocada1' });
        assert.equal(r.estado, 401);
    });

    it('un usuario de Ventas no entra a la gestión de productos', async () => {
        const r = await enviarFormulario('/gestion/ingreso', { email: correoVentas, password: claveTemporal });
        assert.equal(r.estado, 403);
        assert.match(r.texto, /solo para el Administrador/);
        assert.equal(r.cabeceras.get('set-cookie'), null);
    });

    it('el Administrador entra, se redirige y recibe una cookie httpOnly y SameSite Strict', async () => {
        const r = await enviarFormulario('/gestion/ingreso', { email: correoAdmin, password: claveTemporal });
        assert.equal(r.estado, 303);
        assert.equal(r.cabeceras.get('location'), '/gestion/productos');
        const cookie = r.cabeceras.get('set-cookie');
        assert.match(cookie, /HttpOnly/i);
        assert.match(cookie, /SameSite=Strict/i);
        cookieAdmin = cookie.split(';')[0];
    });

    it('las páginas de gestión sin cookie redirigen al ingreso', async () => {
        for (const ruta of ['/gestion/productos', '/gestion/productos/nuevo']) {
            const respuesta = await fetch(`${base}${ruta}`, { redirect: 'manual' });
            assert.equal(respuesta.status, 303);
            assert.equal(respuesta.headers.get('location'), '/gestion/ingreso');
        }
    });

    it('el formulario de producto nuevo con datos erróneos responde 400 y marca los campos', async () => {
        const datos = productoValido({ precio: '-5', nombre: '' });
        const r = await enviarFormulario('/gestion/productos', datos, cookieAdmin);
        assert.equal(r.estado, 400);
        assert.match(r.texto, /El precio debe ser mayor que 0/);
        assert.match(r.texto, /El nombre debe tener entre 2 y 100 caracteres/);
    });

    it('el formulario escapa el texto escrito para que no se ejecute como HTML', async () => {
        const datos = productoValido({ nombre: '<b>negrita</b>' });
        const r = await enviarFormulario('/gestion/productos', datos, cookieAdmin);
        assert.equal(r.estado, 400);
        assert.ok(!r.texto.includes('<b>negrita</b>'));
        assert.match(r.texto, /&lt;b&gt;negrita&lt;\/b&gt;/);
    });

    it('el formulario válido crea el producto y redirige con el aviso', async () => {
        const datos = productoValido();
        const r = await enviarFormulario('/gestion/productos', datos, cookieAdmin);
        assert.equal(r.estado, 303);
        assert.equal(r.cabeceras.get('location'), '/gestion/productos?aviso=creado');
        const [filas] = await db.execute('SELECT 1 FROM productos WHERE nombre_producto = ?', [datos.nombre]);
        assert.equal(filas.length, 1);
    });

    it('las acciones de la tabla funcionan por POST: stock, estado y eliminar', async () => {
        const id = (await llamar('POST', '', productoValido({ stock: 2 }))).datos.producto.id;
        const stock = await enviarFormulario(`/gestion/productos/${id}/stock`, { delta: '-5' }, cookieAdmin);
        assert.equal(stock.estado, 409);
        assert.match(stock.texto, /por debajo de 0/);
        const estado = await enviarFormulario(`/gestion/productos/${id}/estado`, { activo: '0' }, cookieAdmin);
        assert.equal(estado.estado, 303);
        const borrar = await enviarFormulario(`/gestion/productos/${id}/eliminar`, {}, cookieAdmin);
        assert.equal(borrar.estado, 303);
    });
});
