import { useState } from 'react';
import Ventana from './Ventana.jsx';
import ControlCantidad from './ControlCantidad.jsx';
import Campo from './Campo.jsx';
import { useCarrito } from '../contexto/CarritoContext.jsx';
import { useAviso } from '../contexto/AvisoContext.jsx';
import { claveDeLinea } from '../contexto/carritoReducer.js';
import { formatearPrecio } from '../utilidades/formato.js';
import {
    ANADIDOS,
    CANTIDAD_MAXIMA,
    TAMANOS,
    TIPOS_AREPA,
    calcularPrecioUnitario,
    opcionesIniciales
} from '../utilidades/opciones.js';

/**
 * Opciones propias de la arepa: aliñada o simple y los añadidos que suma el cliente.
 * @param {{opciones: object, alCambiar: (opciones: object) => void}} props Opciones actuales y acción al cambiar
 * @returns {import('react').JSX.Element} Los controles de la arepa
 */
function OpcionesArepa({ opciones, alCambiar }) {
    /**
     * Marca o desmarca un añadido.
     * @param {string} clave carne o queso
     */
    function alternarAnadido(clave) {
        const elegidos = opciones.adicionales.includes(clave)
            ? opciones.adicionales.filter(c => c !== clave)
            : [...opciones.adicionales, clave];
        alCambiar({ ...opciones, adicionales: elegidos });
    }
    return (
        <>
            <fieldset className="grupo-opciones">
                <legend>Tipo de arepa</legend>
                {Object.entries(TIPOS_AREPA).map(([tipo, diferencia]) => (
                    <label key={tipo} className="opcion">
                        <input
                            type="radio"
                            name="tipo-arepa"
                            checked={opciones.tipo === tipo}
                            onChange={() => alCambiar({ ...opciones, tipo })}
                        />
                        {tipo}
                        {diferencia !== 0 && `, ${formatearPrecio(diferencia)}`}
                    </label>
                ))}
            </fieldset>
            <fieldset className="grupo-opciones">
                <legend>Añadidos</legend>
                {Object.entries(ANADIDOS).map(([clave, anadido]) => (
                    <label key={clave} className="opcion">
                        <input
                            type="checkbox"
                            checked={opciones.adicionales.includes(clave)}
                            onChange={() => alternarAnadido(clave)}
                        />
                        {anadido.etiqueta}, {formatearPrecio(anadido.precio)}
                    </label>
                ))}
            </fieldset>
        </>
    );
}

/**
 * Lista desplegable del tamaño de la bebida.
 * @param {{opciones: object, alCambiar: (opciones: object) => void}} props Opciones actuales y acción al cambiar
 * @returns {import('react').JSX.Element} El campo de tamaño
 */
function OpcionesBebida({ opciones, alCambiar }) {
    return (
        <Campo
            como="select"
            etiqueta="Tamaño"
            value={opciones.tamano}
            onChange={evento => alCambiar({ ...opciones, tamano: evento.target.value })}
        >
            {Object.entries(TAMANOS).map(([tamano, diferencia]) => (
                <option key={tamano} value={tamano}>
                    {tamano}
                    {diferencia !== 0 && `, ${diferencia > 0 ? '+' : ''}${formatearPrecio(diferencia)}`}
                </option>
            ))}
        </Campo>
    );
}

/**
 * Ventana ¿Cómo lo quieres? para elegir opciones, cantidad y detalles antes de agregar al carrito.
 * Cambia según el tipo de producto: arepa, bebida o producto sencillo.
 * @param {{producto: object, alCerrar: () => void}} props Producto elegido y acción al cerrar
 * @returns {import('react').JSX.Element} La ventana de opciones
 */
export default function VentanaOpciones({ producto, alCerrar }) {
    const { agregar } = useCarrito();
    const mostrarAviso = useAviso();
    const [opciones, setOpciones] = useState(() => opcionesIniciales(producto.tipo));
    const [cantidad, setCantidad] = useState(1);
    const [nota, setNota] = useState('');

    const { precio, etiquetas } = calcularPrecioUnitario(producto, opciones);
    const maximo = Math.min(CANTIDAD_MAXIMA, producto.stock);

    /**
     * Agrega la línea al carrito con el precio calculado y cierra la ventana.
     * @param {import('react').FormEvent} evento Envío del formulario
     */
    function alAgregar(evento) {
        evento.preventDefault();
        agregar({
            clave: claveDeLinea(producto.id, opciones, nota),
            idProducto: producto.id,
            nombre: producto.nombre,
            imagen: producto.imagen,
            precioUnitario: precio,
            etiquetas,
            opciones,
            cantidad,
            nota: nota.trim(),
            stock: producto.stock
        });
        mostrarAviso(`${producto.nombre} agregado al carrito`);
        alCerrar();
    }

    return (
        <Ventana titulo="¿Cómo lo quieres?" alCerrar={alCerrar}>
            <form className="formulario-opciones" onSubmit={alAgregar}>
                <p className="nombre-producto">{producto.nombre}</p>
                {producto.descripcion && <p className="descripcion">{producto.descripcion}</p>}
                {producto.tipo === 'Arepa' && <OpcionesArepa opciones={opciones} alCambiar={setOpciones} />}
                {producto.tipo === 'Bebida' && <OpcionesBebida opciones={opciones} alCambiar={setOpciones} />}
                <ControlCantidad valor={cantidad} maximo={maximo} alCambiar={setCantidad} />
                <Campo
                    como="textarea"
                    etiqueta="Detalles"
                    placeholder="Mensaje para cocina"
                    maxLength={150}
                    rows={2}
                    value={nota}
                    onChange={evento => setNota(evento.target.value)}
                />
                <div className="pie-ventana">
                    <p className="total">
                        Total <strong>{formatearPrecio(precio * cantidad)}</strong>
                    </p>
                    <button type="submit" className="boton-principal">
                        Agregar al carrito
                    </button>
                </div>
            </form>
        </Ventana>
    );
}
