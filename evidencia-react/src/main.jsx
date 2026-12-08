import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { ProveedorSesion } from './contexto/SesionContext.jsx';
import { ProveedorCarrito } from './contexto/CarritoContext.jsx';
import { ProveedorAvisos } from './contexto/AvisoContext.jsx';
import './estilos/global.css';

// Punto de entrada: monta la aplicación con el enrutador, la sesión, el carrito y los avisos
createRoot(document.getElementById('raiz')).render(
    <StrictMode>
        <BrowserRouter>
            <ProveedorSesion>
                <ProveedorCarrito>
                    <ProveedorAvisos>
                        <App />
                    </ProveedorAvisos>
                </ProveedorCarrito>
            </ProveedorSesion>
        </BrowserRouter>
    </StrictMode>
);
