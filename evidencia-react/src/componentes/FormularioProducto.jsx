import Campo from './Campo.jsx';
import SelectorImagen from './SelectorImagen.jsx';

const TIPOS = ['Arepa', 'Bebida', 'Simple'];

/**
 * Formulario de producto de las pantallas A10 y A11. Es controlado: el estado lo guarda la página que lo usa.
 * @param {{datos: object, alCambiar: (datos: object) => void, alEnviar: (evento: Event) => void,
 * categorias: object[], imagenes: string[], errores: Object<string, string>, textoBoton: string,
 * enviando: boolean}} props Datos del formulario, listas para elegir, errores y texto del botón
 * @returns {import('react').JSX.Element} El formulario
 */
export default function FormularioProducto(props) {
    const { datos, alCambiar, alEnviar, categorias, imagenes, errores, textoBoton, enviando } = props;
    const alEscribir = evento => alCambiar({ ...datos, [evento.target.name]: evento.target.value });

    return (
        <form className="tarjeta-formulario formulario-producto" onSubmit={alEnviar} noValidate>
            <Campo
                como="select"
                etiqueta="Categoría"
                name="idCategoria"
                value={datos.idCategoria}
                onChange={alEscribir}
                error={errores.idCategoria}
            >
                <option value="">Elige una categoría</option>
                {categorias.map(categoria => (
                    <option key={categoria.id} value={categoria.id}>
                        {categoria.nombre}
                    </option>
                ))}
            </Campo>
            <Campo
                etiqueta="Subcategoría"
                name="subcategoria"
                placeholder="Rellenas"
                maxLength={50}
                value={datos.subcategoria}
                onChange={alEscribir}
                error={errores.subcategoria}
            />
            <Campo
                como="select"
                etiqueta="Tipo, define las opciones"
                name="tipo"
                value={datos.tipo}
                onChange={alEscribir}
                error={errores.tipo}
            >
                {TIPOS.map(tipo => (
                    <option key={tipo} value={tipo}>
                        {tipo}
                    </option>
                ))}
            </Campo>
            <Campo
                etiqueta="Nombre"
                name="nombre"
                placeholder="Ingresar nombre"
                maxLength={100}
                value={datos.nombre}
                onChange={alEscribir}
                error={errores.nombre}
            />
            <Campo
                como="textarea"
                etiqueta="Descripción"
                name="descripcion"
                rows={2}
                maxLength={255}
                placeholder="Descripción corta"
                value={datos.descripcion}
                onChange={alEscribir}
                error={errores.descripcion}
            />
            <div className="fila-campos">
                <Campo
                    etiqueta="Precio en pesos"
                    name="precio"
                    inputMode="numeric"
                    placeholder="5000"
                    value={datos.precio}
                    onChange={alEscribir}
                    error={errores.precio}
                />
                <Campo
                    etiqueta="Stock inicial"
                    name="stock"
                    inputMode="numeric"
                    placeholder="0"
                    value={datos.stock}
                    onChange={alEscribir}
                    error={errores.stock}
                />
            </div>
            <SelectorImagen
                imagenes={imagenes}
                valor={datos.imagen}
                error={errores.imagen}
                alCambiar={imagen => alCambiar({ ...datos, imagen })}
            />
            <button type="submit" className="boton-principal ancho" disabled={enviando}>
                {enviando ? 'Guardando...' : textoBoton}
            </button>
        </form>
    );
}
