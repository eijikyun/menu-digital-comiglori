import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { db, crearEntorno } from './ayudas.js';

// Pruebas de la gestión de usuarios del Administrador: roles (A19), contraseña (A02 y A20) y bloqueo (A21)

const PREFIJO = 'zz.usuarios';
const entorno = crearEntorno(PREFIJO);
let admin;
let cocina;

/** Borra los usuarios de estas pruebas. */
async function limpiar() {
    await db.execute('DELETE FROM usuarios WHERE email LIKE ?', [`${PREFIJO}.%`]);
}

before(async () => {
    await limpiar();
    await entorno.iniciar();
    admin = await entorno.crearUsuario('Administrador');
    cocina = await entorno.crearUsuario('Cocina');
});

after(async () => {
    await limpiar();
    await entorno.terminar();
    await db.end();
});

describe('Usuarios', () => {
    it('lista el personal sin contraseñas y filtra por rol', async () => {
        const r = await entorno.llamar('GET', '/usuarios', undefined, admin.token);
        assert.equal(r.estado, 200);
        assert.ok(r.datos.usuarios.every(u => u.rol !== 'Cliente' && !('password_hash' in u)));
        const soloCocina = await entorno.llamar('GET', '/usuarios?rol=Cocina', undefined, admin.token);
        assert.ok(soloCocina.datos.usuarios.every(u => u.rol === 'Cocina'));
        assert.ok(soloCocina.datos.usuarios.some(u => u.id === cocina.id));
        const malo = await entorno.llamar('GET', '/usuarios?rol=Mesero', undefined, admin.token);
        assert.equal(malo.estado, 400);
    });

    it('otro rol no entra a la gestión de usuarios', async () => {
        const r = await entorno.llamar('GET', '/usuarios', undefined, cocina.token);
        assert.equal(r.estado, 403);
        const sinToken = await entorno.llamar('GET', '/usuarios');
        assert.equal(sinToken.estado, 401);
    });

    it('rechaza una contraseña corta y un usuario que no existe', async () => {
        const corta = await entorno.llamar(
            'PATCH',
            `/usuarios/${cocina.id}/password`,
            { password: '123' },
            admin.token
        );
        assert.equal(corta.estado, 400);
        const nueva = randomBytes(8).toString('hex');
        const noExiste = await entorno.llamar('PATCH', '/usuarios/999999/password', { password: nueva }, admin.token);
        assert.equal(noExiste.estado, 404);
    });

    it('cambia la contraseña: la vieja deja de servir y la nueva sí entra', async () => {
        const nueva = randomBytes(8).toString('hex');
        const r = await entorno.llamar('PATCH', `/usuarios/${cocina.id}/password`, { password: nueva }, admin.token);
        assert.equal(r.estado, 200);
        const vieja = await entorno.llamar('POST', '/auth/login', {
            email: cocina.email,
            password: entorno.claveTemporal
        });
        assert.equal(vieja.estado, 401);
        const conNueva = await entorno.llamar('POST', '/auth/login', { email: cocina.email, password: nueva });
        assert.equal(conNueva.estado, 200);
        await entorno.llamar(
            'PATCH',
            `/usuarios/${cocina.id}/password`,
            { password: entorno.claveTemporal },
            admin.token
        );
    });

    it('bloquea a un usuario y ya no puede iniciar sesión', async () => {
        const r = await entorno.llamar('PATCH', `/usuarios/${cocina.id}/estado`, { activo: false }, admin.token);
        assert.equal(r.estado, 200);
        assert.equal(r.datos.usuario.activo, false);
        const ingreso = await entorno.llamar('POST', '/auth/login', {
            email: cocina.email,
            password: entorno.claveTemporal
        });
        assert.equal(ingreso.estado, 403);
        assert.equal(ingreso.datos.mensaje, 'El usuario está bloqueado');
    });

    it('lo desbloquea y vuelve a entrar', async () => {
        const r = await entorno.llamar('PATCH', `/usuarios/${cocina.id}/estado`, { activo: true }, admin.token);
        assert.equal(r.estado, 200);
        const ingreso = await entorno.llamar('POST', '/auth/login', {
            email: cocina.email,
            password: entorno.claveTemporal
        });
        assert.equal(ingreso.estado, 200);
    });

    it('el Administrador no puede bloquearse a sí mismo', async () => {
        const r = await entorno.llamar('PATCH', `/usuarios/${admin.id}/estado`, { activo: false }, admin.token);
        assert.equal(r.estado, 409);
        assert.equal(r.datos.mensaje, 'No puedes bloquear tu propia cuenta');
        const malo = await entorno.llamar('PATCH', `/usuarios/${cocina.id}/estado`, { activo: 'si' }, admin.token);
        assert.equal(malo.estado, 400);
    });
});
