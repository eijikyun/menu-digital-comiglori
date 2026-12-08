import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Encabezado from '../componentes/Encabezado.jsx';
import Campo from '../componentes/Campo.jsx';
import { useSesion } from '../contexto/SesionContext.jsx';
import { validarIngreso } from '../utilidades/validaciones.js';

/**
 * Pantalla A01, ingreso del personal con correo y contraseña individual (RF-01).
 * En este módulo solo el Administrador sigue al inventario.
 * @returns {import('react').JSX.Element} El formulario de ingreso
 */
export default function PaginaIngresoPersonal() {
    const { ingresar, salir, usuario } = useSesion();
    const navegar = useNavigate();
    const [datos, setDatos] = useState({ email: '', password: '' });
    const [errores, setErrores] = useState({});
    const [mensaje, setMensaje] = useState('');
    const [enviando, setEnviando] = useState(false);

    /**
     * Valida, pide el token a la API y entra al inventario si el rol es Administrador.
     * @param {import('react').FormEvent} evento Envío del formulario
     */
    async function alEnviar(evento) {
        evento.preventDefault();
        const encontrados = validarIngreso(datos);
        setErrores(encontrados);
        setMensaje('');
        if (Object.keys(encontrados).length > 0) return;
        setEnviando(true);
        try {
            const ingresado = await ingresar(datos.email, datos.password);
            if (ingresado.rol !== 'Administrador') {
                salir();
                setMensaje('Este módulo es del Administrador. Ventas y Cocina usan su propia pantalla.');
                return;
            }
            navegar('/admin/inventario');
        } catch (falla) {
            setMensaje(falla.message);
        } finally {
            setEnviando(false);
        }
    }

    const alEscribir = evento => setDatos({ ...datos, [evento.target.name]: evento.target.value });
    return (
        <main className="pantalla">
            <Encabezado titulo="Personal" volver="/" />
            {usuario?.rol === 'Administrador' && (
                <p className="mensaje-estado">
                    Ya ingresaste como {usuario.nombre}.{' '}
                    <button type="button" className="boton-texto" onClick={() => navegar('/admin/inventario')}>
                        Ir al inventario
                    </button>
                </p>
            )}
            <form className="tarjeta-formulario" onSubmit={alEnviar} noValidate>
                <img className="logo" src="/assets/ic_comiglori_logo.png" alt="Comiglori" />
                <Campo
                    etiqueta="Correo"
                    name="email"
                    type="email"
                    value={datos.email}
                    onChange={alEscribir}
                    error={errores.email}
                    autoComplete="username"
                />
                <Campo
                    etiqueta="Contraseña"
                    name="password"
                    type="password"
                    value={datos.password}
                    onChange={alEscribir}
                    error={errores.password}
                    autoComplete="current-password"
                />
                {mensaje && (
                    <p className="mensaje-estado error" role="alert">
                        {mensaje}
                    </p>
                )}
                <button type="submit" className="boton-principal" disabled={enviando}>
                    {enviando ? 'Revisando...' : 'Ingresar'}
                </button>
            </form>
        </main>
    );
}
