import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Encabezado from '../componentes/Encabezado.jsx';
import EstadoCarga from '../componentes/EstadoCarga.jsx';
import FormularioProducto from '../componentes/FormularioProducto.jsx';
import { useSesion } from '../contexto/SesionContext.jsx';
import { useAviso } from '../contexto/AvisoContext.jsx';
import { api } from '../servicios/api.js';
import { validarProducto } from '../utilidades/validaciones.js';

const VACIO = {
    nombre: '',
    descripcion: '',
    subcategoria: '',
    tipo: 'Simple',
    precio: '',
    stock: '0',
    idCategoria: '',
    imagen: ''
};

/**
 * Pasa un producto de la API a los campos del formulario, todos como texto.
 * @param {object} producto Producto de la API
 * @returns {object} Datos para el formulario
 */
function aFormulario(producto) {
    return {
        nombre: producto.nombre,
        descripcion: producto.descripcion ?? '',
        subcategoria: producto.subcategoria ?? '',
        tipo: producto.tipo,
        precio: String(producto.precio),
        stock: String(producto.stock),
        idCategoria: String(producto.idCategoria),
        imagen: producto.imagen
    };
}

/**
 * Carga las categorías, las imágenes y, si se edita, el producto. El producto se busca en el inventario del
 * Administrador porque la consulta pública no muestra los productos inhabilitados.
 * @param {string|undefined} id Identificador del producto o undefined si es nuevo
 * @param {string} token Token del Administrador
 * @returns {Promise<{categorias: object[], imagenes: string[], producto: object|null}>} Datos de la pantalla
 * @throws {Error} Si se pide editar un producto que no existe
 */
async function cargarDatos(id, token) {
    const [categorias, imagenes, inventario] = await Promise.all([
        api.listarCategorias(),
        api.listarImagenes(token),
        id ? api.listarInventario(token) : Promise.resolve({ productos: [] })
    ]);
    const producto = id ? inventario.productos.find(p => p.id === Number(id)) : null;
    if (id && !producto) throw new Error('El producto no existe');
    return { categorias: categorias.categorias, imagenes: imagenes.imagenes, producto };
}

/**
 * Pantallas A10 y A11, nuevo producto y editar producto, con el botón para inhabilitarlo (RF-06, RF-07, RF-08).
 * @returns {import('react').JSX.Element} El formulario de producto
 */
export default function PaginaProducto() {
    const { id } = useParams();
    const { token } = useSesion();
    const mostrarAviso = useAviso();
    const navegar = useNavigate();
    const [listas, setListas] = useState({ categorias: [], imagenes: [] });
    const [datos, setDatos] = useState(VACIO);
    const [activo, setActivo] = useState(true);
    const [errores, setErrores] = useState({});
    const [estado, setEstado] = useState({ cargando: true, error: '' });
    const [enviando, setEnviando] = useState(false);

    // Al abrir la pantalla trae las listas y, si es edición, el producto
    useEffect(() => {
        cargarDatos(id, token)
            .then(({ categorias, imagenes, producto }) => {
                setListas({ categorias, imagenes });
                if (producto) {
                    setDatos(aFormulario(producto));
                    setActivo(producto.activo);
                }
                setEstado({ cargando: false, error: '' });
            })
            .catch(falla => setEstado({ cargando: false, error: falla.message }));
    }, [id, token]);

    /**
     * Valida en el navegador y guarda en la API. Los errores del servidor se muestran en su campo.
     * @param {import('react').FormEvent} evento Envío del formulario
     */
    async function alGuardar(evento) {
        evento.preventDefault();
        const encontrados = validarProducto(datos);
        setErrores(encontrados);
        if (Object.keys(encontrados).length > 0) return;
        setEnviando(true);
        const producto = {
            ...datos,
            precio: Number(datos.precio),
            stock: Number(datos.stock),
            idCategoria: Number(datos.idCategoria)
        };
        try {
            const respuesta = id
                ? await api.actualizarProducto(id, producto, token)
                : await api.crearProducto(producto, token);
            mostrarAviso(respuesta.mensaje);
            navegar('/admin/inventario');
        } catch (falla) {
            setErrores(falla.errores);
            mostrarAviso(falla.message, 'error');
        } finally {
            setEnviando(false);
        }
    }

    /**
     * Guarda los datos nuevos y borra el error de los campos que el usuario acaba de corregir.
     * @param {object} nuevos Datos del formulario con el cambio
     */
    function alCambiarDatos(nuevos) {
        setErrores(previos => {
            const quedan = { ...previos };
            for (const campo of Object.keys(nuevos)) if (nuevos[campo] !== datos[campo]) delete quedan[campo];
            return quedan;
        });
        setDatos(nuevos);
    }

    /**
     * Borra el producto después de confirmarlo. El servidor no deja borrar un producto que ya tiene ventas;
     * en ese caso se muestra su mensaje y se puede inhabilitar.
     */
    async function alEliminar() {
        if (!window.confirm(`¿Eliminar ${datos.nombre}? Esta acción no se puede deshacer.`)) return;
        try {
            const respuesta = await api.eliminarProducto(id, token);
            mostrarAviso(respuesta.mensaje);
            navegar('/admin/inventario');
        } catch (falla) {
            mostrarAviso(falla.errores?.id || falla.message, 'error');
        }
    }

    /** Habilita o inhabilita el producto sin borrarlo, así no se pierde su historial de ventas. */
    async function alternarEstado() {
        try {
            const respuesta = await api.cambiarEstado(id, !activo, token);
            setActivo(respuesta.producto.activo);
            mostrarAviso(respuesta.producto.activo ? 'Producto habilitado' : 'Producto inhabilitado');
        } catch (falla) {
            mostrarAviso(falla.message, 'error');
        }
    }

    return (
        <main className="pantalla pantalla-admin">
            <Encabezado titulo={id ? 'Editar producto' : 'Nuevo producto'} volver="/admin/inventario" />
            <EstadoCarga cargando={estado.cargando} error={estado.error} />
            {!estado.cargando && !estado.error && (
                <>
                    <FormularioProducto
                        datos={datos}
                        alCambiar={alCambiarDatos}
                        alEnviar={alGuardar}
                        errores={errores}
                        categorias={listas.categorias}
                        imagenes={listas.imagenes}
                        enviando={enviando}
                        textoBoton={id ? 'Guardar cambios' : 'Agregar producto'}
                    />
                    {id && (
                        <>
                            <button type="button" className="boton-secundario ancho" onClick={alternarEstado}>
                                {activo ? 'Inhabilitar producto' : 'Habilitar producto'}
                            </button>
                            <button type="button" className="boton-peligro ancho" onClick={alEliminar}>
                                Eliminar producto
                            </button>
                        </>
                    )}
                </>
            )}
        </main>
    );
}
