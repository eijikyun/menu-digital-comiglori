import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { db, crearEntorno } from './ayudas.js';

// Pruebas de las categorías (A13) y los añadidos por producto (A14)

const PREFIJO = 'zz.categorias';
const entorno = crearEntorno(PREFIJO);
const nombreCategoria = `ZZ Categoria ${entorno.sufijo}`;
const nombreAnadido = `Zz Huevo ${entorno.sufijo.replace(/[0-9]/g, 'x')}`;
let admin;
let ventas;

/** Borra las categorías, productos, añadidos y usuarios de estas pruebas. */
async function limpiar() {
    await db.execute("DELETE FROM productos WHERE nombre_producto LIKE 'ZZ Categoria%'");
    await db.execute("DELETE FROM categorias WHERE nombre_categoria LIKE 'ZZ Categoria%'");
    await db.execute("DELETE FROM anadidos WHERE nombre_anadido LIKE 'Zz %'");
    await db.execute('DELETE FROM usuarios WHERE email LIKE ?', [`${PREFIJO}.%`]);
}

before(async () => {
    await limpiar();
    await entorno.iniciar();
    admin = await entorno.crearUsuario('Administrador');
    ventas = await entorno.crearUsuario('Ventas');
});

after(async () => {
    await limpiar();
    await entorno.terminar();
    await db.end();
});

describe('Categorías', () => {
    let id;

    it('el menú público lista las categorías activas', async () => {
        const r = await entorno.llamar('GET', '/categorias');
        assert.equal(r.estado, 200);
        assert.ok(r.datos.categorias.some(c => c.nombre === 'Arepas'));
        assert.ok(r.datos.categorias.every(c => c.activo === true));
    });

    it('sin sesión o con rol Ventas no deja crear', async () => {
        const sinToken = await entorno.llamar('POST', '/categorias', { nombre: nombreCategoria });
        assert.equal(sinToken.estado, 401);
        const conVentas = await entorno.llamar('POST', '/categorias', { nombre: nombreCategoria }, ventas.token);
        assert.equal(conVentas.estado, 403);
    });

    it('rechaza un nombre vacío, con símbolos o una imagen fuera de assets', async () => {
        for (const cuerpo of [
            { nombre: '' },
            { nombre: 'Arepas<script>' },
            { nombre: 'Postres', imagen: 'http://x' }
        ]) {
            const r = await entorno.llamar('POST', '/categorias', cuerpo, admin.token);
            assert.equal(r.estado, 400);
        }
    });

    it('el Administrador crea una categoría', async () => {
        const r = await entorno.llamar(
            'POST',
            '/categorias',
            { nombre: nombreCategoria, descripcion: 'Categoría de prueba' },
            admin.token
        );
        assert.equal(r.estado, 201);
        assert.equal(r.datos.mensaje, 'Categoría creada');
        assert.equal(r.datos.categoria.nombre, nombreCategoria);
        assert.equal(r.datos.categoria.productos, 0);
        id = r.datos.categoria.id;
    });

    it('no deja repetir el nombre, sin importar mayúsculas', async () => {
        const r = await entorno.llamar('POST', '/categorias', { nombre: nombreCategoria.toUpperCase() }, admin.token);
        assert.equal(r.estado, 409);
        assert.equal(r.datos.mensaje, 'Ya existe una categoría con ese nombre');
    });

    it('edita la categoría y responde 404 si no existe', async () => {
        const r = await entorno.llamar('PUT', `/categorias/${id}`, { nombre: `${nombreCategoria} B` }, admin.token);
        assert.equal(r.estado, 200);
        assert.equal(r.datos.categoria.nombre, `${nombreCategoria} B`);
        const noExiste = await entorno.llamar('PUT', '/categorias/999999', { nombre: 'Otra' }, admin.token);
        assert.equal(noExiste.estado, 404);
    });

    it('inhabilitada no sale en el menú pero sí en la gestión', async () => {
        const r = await entorno.llamar('PATCH', `/categorias/${id}/estado`, { activo: false }, admin.token);
        assert.equal(r.estado, 200);
        const menu = await entorno.llamar('GET', '/categorias');
        assert.ok(!menu.datos.categorias.some(c => c.id === id));
        const gestion = await entorno.llamar('GET', '/categorias/gestion', undefined, admin.token);
        assert.ok(gestion.datos.categorias.some(c => c.id === id && c.activo === false));
        const malo = await entorno.llamar('PATCH', `/categorias/${id}/estado`, { activo: 'no' }, admin.token);
        assert.equal(malo.estado, 400);
    });

    it('no deja eliminar una categoría con productos', async () => {
        await db.execute(
            `INSERT INTO productos (nombre_producto, tipo, precio, stock, imagen, id_categoria)
             VALUES (?, 'Simple', 1000, 1, './assets/productos/empanada.jpg', ?)`,
            [`${nombreCategoria} producto`, id]
        );
        const r = await entorno.llamar('DELETE', `/categorias/${id}`, undefined, admin.token);
        assert.equal(r.estado, 409);
        assert.match(r.datos.mensaje, /tiene productos/);
    });

    it('sin productos la elimina y luego responde 404', async () => {
        await db.execute('DELETE FROM productos WHERE id_categoria = ?', [id]);
        const r = await entorno.llamar('DELETE', `/categorias/${id}`, undefined, admin.token);
        assert.equal(r.estado, 200);
        assert.equal(r.datos.mensaje, 'Categoría eliminada');
        const otraVez = await entorno.llamar('DELETE', `/categorias/${id}`, undefined, admin.token);
        assert.equal(otraVez.estado, 404);
    });
});

describe('Añadidos por producto', () => {
    let id;

    it('solo el Administrador ve la lista de añadidos', async () => {
        const conVentas = await entorno.llamar('GET', '/anadidos', undefined, ventas.token);
        assert.equal(conVentas.estado, 403);
        const r = await entorno.llamar('GET', '/anadidos', undefined, admin.token);
        assert.equal(r.estado, 200);
        assert.ok(r.datos.anadidos.some(a => a.nombre === 'Carne' && a.precio === '1000.00'));
    });

    it('rechaza precio negativo, en letras, con decimales o en cero', async () => {
        for (const precio of [-500, 'mil', '10.5', 0]) {
            const r = await entorno.llamar('POST', '/anadidos', { nombre: nombreAnadido, precio }, admin.token);
            assert.equal(r.estado, 400, `precio ${precio}`);
        }
    });

    it('crea un añadido y no deja repetir el nombre', async () => {
        const r = await entorno.llamar('POST', '/anadidos', { nombre: nombreAnadido, precio: '800' }, admin.token);
        assert.equal(r.estado, 201);
        assert.equal(r.datos.anadido.precio, '800.00');
        id = r.datos.anadido.id;
        const repetido = await entorno.llamar('POST', '/anadidos', { nombre: nombreAnadido, precio: 1 }, admin.token);
        assert.equal(repetido.estado, 409);
    });

    it('asigna el añadido a la Arepa con queso junto con los que ya tenía', async () => {
        const antes = await entorno.llamar('GET', '/productos/2/anadidos');
        const ids = antes.datos.anadidos.map(a => a.id);
        const r = await entorno.llamar('PUT', '/productos/2/anadidos', { anadidos: [...ids, id] }, admin.token);
        assert.equal(r.estado, 200);
        assert.ok(r.datos.anadidos.some(a => a.id === id));
        const malo = await entorno.llamar('PUT', '/productos/2/anadidos', { anadidos: [999999] }, admin.token);
        assert.equal(malo.estado, 400);
        const enLetras = await entorno.llamar('PUT', '/productos/2/anadidos', { anadidos: 'carne' }, admin.token);
        assert.equal(enLetras.estado, 400);
    });

    it('inhabilitado ya no se ofrece en el producto', async () => {
        await entorno.llamar('PATCH', `/anadidos/${id}/estado`, { activo: false }, admin.token);
        const r = await entorno.llamar('GET', '/productos/2/anadidos');
        assert.ok(!r.datos.anadidos.some(a => a.id === id));
    });

    it('eliminado desaparece del producto y luego responde 404', async () => {
        const r = await entorno.llamar('DELETE', `/anadidos/${id}`, undefined, admin.token);
        assert.equal(r.estado, 200);
        const otraVez = await entorno.llamar('DELETE', `/anadidos/${id}`, undefined, admin.token);
        assert.equal(otraVez.estado, 404);
        const producto = await entorno.llamar('GET', '/productos/999999/anadidos');
        assert.equal(producto.estado, 404);
    });
});
