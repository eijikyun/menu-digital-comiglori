import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Encabezado from '../componentes/Encabezado.jsx';
import Campo from '../componentes/Campo.jsx';
import { useSesion } from '../contexto/SesionContext.jsx';
import { validarIngreso, validarRegistro } from '../utilidades/validaciones.js';

const VACIO = { nombres: '', apellidos: '', email: '', telefono: '', password: '' };

/**
 * Pantallas C18 y C19, Mi cuenta: el cliente ingresa o crea su cuenta para pedir a domicilio o para recoger (RF-12).
 * @returns {import('react').JSX.Element} El formulario de cuenta
 */
export default function PaginaCuenta() {
    const { ingresar, registrar, salir, usuario } = useSesion();
    const navegar = useNavigate();
    const [modo, setModo] = useState('ingresar');
    const [datos, setDatos] = useState(VACIO);
    const [errores, setErrores] = useState({});
    const [mensaje, setMensaje] = useState('');
    const [enviando, setEnviando] = useState(false);

    const esRegistro = modo === 'registro';

    /**
     * Guarda lo que escribe el usuario en el campo que corresponde.
     * @param {import('react').ChangeEvent<HTMLInputElement>} evento Cambio del campo
     */
    function alEscribir(evento) {
        setDatos({ ...datos, [evento.target.name]: evento.target.value });
    }

    /**
     * Valida, llama a la API y, si todo sale bien, sigue al pedido.
     * @param {import('react').FormEvent} evento Envío del formulario
     */
    async function alEnviar(evento) {
        evento.preventDefault();
        const encontrados = esRegistro ? validarRegistro(datos) : validarIngreso(datos);
        setErrores(encontrados);
        setMensaje('');
        if (Object.keys(encontrados).length > 0) return;
        setEnviando(true);
        try {
            const usuario = esRegistro ? await registrar(datos) : await ingresar(datos.email, datos.password);
            if (usuario.rol !== 'Cliente') {
                salir();
                setMensaje('Esta cuenta es del personal. Usa el ingreso del personal.');
                return;
            }
            navegar('/pedido');
        } catch (falla) {
            setMensaje(falla.message);
        } finally {
            setEnviando(false);
        }
    }

    if (usuario?.rol === 'Cliente') {
        return (
            <main className="pantalla">
                <Encabezado titulo="Mi cuenta" volver="/carrito" />
                <section className="tarjeta-formulario">
                    <h2>Hola, {usuario.nombre}</h2>
                    <p>Ya ingresaste con tu cuenta de cliente.</p>
                    <button type="button" className="boton-principal" onClick={() => navegar('/pedido')}>
                        Seguir al pedido
                    </button>
                    <button type="button" className="boton-peligro ancho" onClick={salir}>
                        Cerrar sesión
                    </button>
                </section>
            </main>
        );
    }

    return (
        <main className="pantalla">
            <Encabezado titulo="Mi cuenta" volver="/carrito" />
            <div className="pestanas" role="tablist">
                <button type="button" role="tab" aria-selected={!esRegistro} onClick={() => setModo('ingresar')}>
                    Ingresar
                </button>
                <button type="button" role="tab" aria-selected={esRegistro} onClick={() => setModo('registro')}>
                    Crear cuenta
                </button>
            </div>
            <form className="tarjeta-formulario" onSubmit={alEnviar} noValidate>
                {esRegistro && (
                    <>
                        <Campo
                            etiqueta="Nombres"
                            name="nombres"
                            value={datos.nombres}
                            onChange={alEscribir}
                            error={errores.nombres}
                            autoComplete="given-name"
                        />
                        <Campo
                            etiqueta="Apellidos"
                            name="apellidos"
                            value={datos.apellidos}
                            onChange={alEscribir}
                            error={errores.apellidos}
                            autoComplete="family-name"
                        />
                        <Campo
                            etiqueta="Celular"
                            name="telefono"
                            type="tel"
                            value={datos.telefono}
                            onChange={alEscribir}
                            error={errores.telefono}
                            autoComplete="tel"
                            maxLength={10}
                        />
                    </>
                )}
                <Campo
                    etiqueta="Correo"
                    name="email"
                    type="email"
                    value={datos.email}
                    onChange={alEscribir}
                    error={errores.email}
                    autoComplete="email"
                />
                <Campo
                    etiqueta="Contraseña"
                    name="password"
                    type="password"
                    value={datos.password}
                    onChange={alEscribir}
                    error={errores.password}
                    autoComplete={esRegistro ? 'new-password' : 'current-password'}
                />
                {mensaje && (
                    <p className="mensaje-estado error" role="alert">
                        {mensaje}
                    </p>
                )}
                <button type="submit" className="boton-principal" disabled={enviando}>
                    {enviando ? 'Un momento...' : esRegistro ? 'Crear cuenta' : 'Ingresar'}
                </button>
            </form>
        </main>
    );
}
