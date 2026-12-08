# Menú Digital Comiglori: front-end con React

> **Aviso:** módulo hecho para la evidencia GA7-220501096-AA4-EV03. Usa la misma API, la misma base de datos y el
> mismo diseño del proyecto; la diferencia es que el front-end se construye con componentes de React.

Front-end del Menú Digital de Gestión del restaurante Comiglori hecho con **React** y **Vite**. Consume la API REST
del servidor de Node.js del proyecto, carpeta `backend`, sobre la base de datos `menu_digital_db`. No cambia ninguna
tabla ni ninguna ruta del servidor.

## Qué hace

| Pantalla del prototipo | Ruta | Requisito |
|---|---|---|
| C01 Menú principal | `/` | RF-02 |
| C02 Buscar, sin importar tildes ni mayúsculas | `/buscar` | RF-02 |
| C03 y C04 Categoría por subcategorías | `/categoria/:id` | RF-02 |
| C05 Producto agotado, no se puede elegir | tarjeta del menú | RF-03 |
| C06 a C08 ¿Cómo lo quieres? para arepa, bebida y producto sencillo | ventana | RF-03 |
| C09 y C10 Carrito y carrito vacío | `/carrito` | RF-03 |
| C18 y C19 Mi cuenta: ingresar o crear cuenta | `/cuenta` | RF-12 |
| C21 a C24 ¿Será domicilio?, dirección y resumen | `/pedido` | RF-04 |
| C26 Pedido enviado | `/pedido/enviado` | RF-04 |
| A01 Ingreso del personal con correo y contraseña | `/personal` | RF-01 |
| A08 Inventario con stock + y - | `/admin/inventario` | RF-07 |
| A10 y A11 Nuevo y editar producto, habilitar, inhabilitar o eliminar | `/admin/inventario/nuevo` y `/admin/inventario/:id` | RF-06, RF-08 |

Así el Administrador hace las cuatro operaciones del CRUD de productos: crear, consultar, actualizar y eliminar.
El servidor no deja eliminar un producto que ya tiene ventas; ese producto se inhabilita para no perder el historial.

El pedido con QR de mesa, Ventas, Cocina y reportes siguen en el proyecto principal.

## Componentes

- **Contextos** en `src/contexto`: `ProveedorSesion` guarda el token JWT, `ProveedorCarrito` usa `useReducer` y
  guarda el carrito en el navegador, y `ProveedorAvisos` muestra mensajes cortos.
- **Componentes reutilizables** en `src/componentes`: `Encabezado`, `NavegacionInferior`, `BarraCategorias`,
  `TarjetaProducto`, `GrillaProductos`, `Ventana`, `VentanaOpciones`, `ControlCantidad`, `LineaCarrito`, `Campo`,
  `EstadoCarga`, `RutaProtegida`, `TarjetaInventario`, `SelectorImagen` y `FormularioProducto`.
- **Pantallas** en `src/paginas`, una por ruta de React Router.
- **Servicios** en `src/servicios`: `api.js` con `fetch` hacia `/api/v1` y el hook `useProductos`.
- **Utilidades** en `src/utilidades`: formato de precios, opciones de cada tipo de producto y validaciones.

## Avances frente a la evidencia anterior

- La AA3 hizo el módulo de productos con Spring Boot y vistas JSP generadas en el servidor. Aquí la interfaz es una
  aplicación de una sola página que cambia de pantalla sin recargar y pide los datos a la API REST.
- Se agregan la carta completa del cliente, el carrito con opciones y precios, la cuenta del cliente y el envío del
  pedido, que antes no estaban en el módulo con framework.
- El estado compartido queda en contextos de React y el carrito se calcula con un reducer probado con Vitest.

## Seguridad

- La contraseña se revisa en el servidor con bcrypt; el navegador solo guarda el token JWT en `sessionStorage`.
- El inventario pide el rol Administrador en el navegador y el servidor vuelve a revisar el token en cada petición.
- El precio final del pedido lo calcula el servidor con la base de datos.
- React escapa el texto que se muestra, así un nombre con etiquetas HTML no se ejecuta.

## Cómo ejecutarlo

Se necesita Node.js 24 o superior y MySQL 8 con su servicio encendido.

1. Configurar el servidor: copiar `backend/.env.example` como `backend/.env` con los datos de MySQL, ejecutar
   `npm install` y `npm run crear-bd` en la carpeta `backend`.
2. En PowerShell, dentro de `evidencia-react`, ejecutar `./ejecutar.ps1`. Enciende el servidor en el puerto 3000 y el
   front-end en http://localhost:5173. También se puede hacer a mano: `npm start` en `backend` y `npm run dev` aquí.

## Pruebas y estándares

- `npm test` corre 20 pruebas con Vitest del carrito, los precios con opciones y las validaciones con datos erróneos.
- Pruebas con datos erróneos hechas en el navegador con la API encendida:

| Historia | Dato erróneo | Resultado |
|---|---|---|
| Cliente crea su cuenta | Nombre con números y celular 12345 | Un mensaje rojo debajo de cada campo y no se envía |
| Cliente pide a domicilio | Dirección de dos letras | Pide la dirección completa y no envía el pedido |
| Personal ingresa | Contraseña equivocada | El servidor responde «Correo o contraseña incorrectos» |
| Administrador crea un producto | Nombre `<b>`, precio -5 y sin foto | Marca los tres campos y no llama a la API |
| Cliente entra al inventario | Escribe la ruta /admin/inventario | Lo envía al ingreso del personal |

- `npm run lint` revisa el código con ESLint: líneas de máximo 120 caracteres, una sentencia por línea,
  comparaciones estrictas y las reglas de los hooks de React.
- `npm run formato` aplica Prettier con sangría de 4 espacios y comillas simples; `npm run formato:revisar` lo
  comprueba sin cambiar nada.
- `npm run build` genera la versión de producción en `dist`.

## Autor

Emanuel Alexander Arboleda Giraldo, ficha 3336061, Tecnólogo en Análisis y Desarrollo de Software, SENA.
