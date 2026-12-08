import { describe, expect, it } from 'vitest';
import { formatearPrecio, normalizar, rutaImagen } from '../src/utilidades/formato.js';
import { calcularPrecioUnitario, opcionesIniciales } from '../src/utilidades/opciones.js';
import { validarDireccion, validarIngreso, validarProducto, validarRegistro } from '../src/utilidades/validaciones.js';

describe('formato', () => {
    it('escribe precios en pesos con punto de miles', () => {
        expect(formatearPrecio(5000)).toBe('5.000 COP');
    });

    it('convierte la ruta de la imagen y usa el logo si no hay', () => {
        expect(rutaImagen('./assets/productos/chocolate.jpg')).toBe('/assets/productos/chocolate.jpg');
        expect(rutaImagen('')).toBe('/assets/ic_comiglori_logo.png');
    });

    it('compara sin tildes ni mayúsculas', () => {
        expect(normalizar('  Aliñada CAFÉ ')).toBe('alinada cafe');
    });
});

describe('precio con opciones', () => {
    const arepa = { precio: 5000, tipo: 'Arepa' };
    const bebida = { precio: 1700, tipo: 'Bebida' };

    it('suma los añadidos y resta la arepa simple', () => {
        const opciones = { tipo: 'Simple', adicionales: ['carne', 'queso'] };
        expect(calcularPrecioUnitario(arepa, opciones)).toEqual({
            precio: 6300,
            etiquetas: ['Simple', '+Carne', '+Queso']
        });
    });

    it('ignora añadidos que no existen', () => {
        expect(calcularPrecioUnitario(arepa, { tipo: 'Aliñada', adicionales: ['oro'] }).precio).toBe(5000);
    });

    it('aplica el tamaño de la bebida', () => {
        expect(calcularPrecioUnitario(bebida, { tamano: 'Grande' }).precio).toBe(2200);
        expect(calcularPrecioUnitario(bebida, { tamano: 'Gigante' }).etiquetas).toEqual(['Mediano']);
    });

    it('deja igual el producto sencillo', () => {
        expect(calcularPrecioUnitario({ precio: 2500, tipo: 'Simple' }).precio).toBe(2500);
        expect(opcionesIniciales('Simple')).toEqual({});
    });
});

describe('validaciones con datos erróneos', () => {
    it('rechaza correo y contraseña vacíos', () => {
        expect(validarIngreso({ email: 'correo', password: '' })).toEqual({
            email: 'Escribe un correo válido',
            password: 'Escribe la contraseña'
        });
    });

    it('rechaza un registro con datos inválidos', () => {
        const errores = validarRegistro({
            nombres: 'A1',
            apellidos: '',
            email: 'x@',
            telefono: '123',
            password: 'corta'
        });
        expect(Object.keys(errores)).toEqual(['nombres', 'apellidos', 'email', 'telefono', 'password']);
    });

    it('acepta un registro correcto', () => {
        const datos = {
            nombres: 'Ana',
            apellidos: 'Gómez',
            email: 'ana@correo.com',
            telefono: '3001234567',
            password: 'segura123'
        };
        expect(validarRegistro(datos)).toEqual({});
    });

    it('pide una dirección completa', () => {
        expect(validarDireccion('Cl')).not.toBe('');
        expect(validarDireccion('Calle 10 # 5-20')).toBe('');
    });

    it('rechaza un producto con precio, stock y nombre inválidos', () => {
        const errores = validarProducto({
            nombre: '<script>',
            descripcion: '',
            precio: '-5',
            stock: '2.5',
            idCategoria: '',
            imagen: ''
        });
        expect(Object.keys(errores).sort()).toEqual(['idCategoria', 'imagen', 'nombre', 'precio', 'stock']);
    });
});
