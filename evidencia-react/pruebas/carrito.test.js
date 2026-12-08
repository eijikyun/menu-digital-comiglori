import { describe, expect, it } from 'vitest';
import {
    calcularSubtotal,
    carritoReducer,
    claveDeLinea,
    contarUnidades,
    limitarCantidad
} from '../src/contexto/carritoReducer.js';

// Línea de ejemplo con el formato que guarda el carrito
const linea = (cambios = {}) => ({
    clave: claveDeLinea(1, { tipo: 'Aliñada', adicionales: [] }, ''),
    idProducto: 1,
    nombre: 'Arepa con carne',
    precioUnitario: 5000,
    cantidad: 1,
    stock: 8,
    etiquetas: ['Aliñada'],
    ...cambios
});

describe('carritoReducer', () => {
    it('agrega una línea nueva', () => {
        expect(carritoReducer([], { tipo: 'agregar', linea: linea() })).toHaveLength(1);
    });

    it('suma la cantidad si el producto y las opciones son iguales', () => {
        const estado = carritoReducer([linea()], { tipo: 'agregar', linea: linea({ cantidad: 2 }) });
        expect(estado).toHaveLength(1);
        expect(estado[0].cantidad).toBe(3);
    });

    it('crea otra línea si cambian las opciones', () => {
        const otra = linea({ clave: claveDeLinea(1, { tipo: 'Simple', adicionales: [] }, '') });
        expect(carritoReducer([linea()], { tipo: 'agregar', linea: otra })).toHaveLength(2);
    });

    it('no deja pasar del stock al sumar', () => {
        const estado = carritoReducer([linea({ cantidad: 7 })], { tipo: 'agregar', linea: linea({ cantidad: 5 }) });
        expect(estado[0].cantidad).toBe(8);
    });

    it('cambia la cantidad y quita líneas', () => {
        const clave = linea().clave;
        let estado = carritoReducer([linea()], { tipo: 'cambiarCantidad', clave, cantidad: 4 });
        expect(estado[0].cantidad).toBe(4);
        estado = carritoReducer(estado, { tipo: 'quitar', clave });
        expect(estado).toEqual([]);
    });

    it('vacía el carrito y no cambia con una acción desconocida', () => {
        expect(carritoReducer([linea()], { tipo: 'vaciar' })).toEqual([]);
        const estado = [linea()];
        expect(carritoReducer(estado, { tipo: 'otra' })).toBe(estado);
    });

    it('calcula el subtotal y las unidades', () => {
        const lineas = [linea({ cantidad: 2 }), linea({ clave: 'x', precioUnitario: 1500, cantidad: 3 })];
        expect(calcularSubtotal(lineas)).toBe(14500);
        expect(contarUnidades(lineas)).toBe(5);
    });

    it('limita la cantidad entre 1 y 20', () => {
        expect(limitarCantidad(0, 10)).toBe(1);
        expect(limitarCantidad(50, 100)).toBe(20);
    });
});
