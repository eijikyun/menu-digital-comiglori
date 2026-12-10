# Endpoints de la API del Menú Digital

API REST hecha con Node.js, Express y MySQL. Dirección base en el equipo local: `http://localhost:3000/api/v1`

Todas las respuestas son JSON con un campo `mensaje` cuando hay un error. Las rutas protegidas piden el encabezado `Authorization: Bearer <token>`, con el token JWT que entrega el inicio de sesión. Los precios de productos y añadidos se escriben en pesos enteros.

Las colecciones de Postman están en `../postman` y se ejecutan con `npm run caso` y `npm run proyecto` desde esa carpeta.

## Caso de registro e inicio de sesión, AA5-EV01 y EV02

| Método | Ruta | Acceso | Cuerpo | Respuestas |
|---|---|---|---|---|
| POST | /auth/registro | Público | nombres, apellidos, email, telefono, password | 201 usuario Cliente y token, 400 dato inválido, 409 correo repetido |
| POST | /auth/login | Público | email, password | 200 Autenticación satisfactoria y token, 400 faltan datos, 401 Error en la autenticación, 403 usuario bloqueado |
| GET | /auth/perfil | Con token | | 200 usuario, 401 sin token o token alterado |

Registro e inicio de sesión admiten 10 intentos por minuto desde el mismo equipo; el siguiente responde 429.

## Servicios del proyecto, AA5-EV03 y EV04

### Catálogo y categorías

| Método | Ruta | Acceso | Cuerpo | Respuestas |
|---|---|---|---|---|
| GET | /categorias | Público | | 200 categorías activas con su número de productos |
| GET | /categorias/gestion | Administrador | | 200 todas las categorías |
| POST | /categorias | Administrador | nombre, descripcion, imagen | 201 creada, 400, 401, 403, 409 nombre repetido |
| PUT | /categorias/{id} | Administrador | igual que POST | 200, 400, 404, 409 |
| PATCH | /categorias/{id}/estado | Administrador | activo: true o false | 200 habilitada o inhabilitada, 400, 404 |
| DELETE | /categorias/{id} | Administrador | | 200 eliminada, 404, 409 la categoría tiene productos |
| GET | /productos | Público | ?categoria=id opcional | 200 productos activos con sus añadidos, 400 categoría no numérica |
| GET | /productos/{id} | Público | | 200 producto, 404 no existe |
| POST | /productos | Administrador | nombre, descripcion, subcategoria, tipo, precio, stock, imagen, idCategoria | 201 creado, 400 dato inválido, 401, 403, 409 nombre repetido |
| PUT | /productos/{id} | Administrador | igual que POST | 200 actualizado, 400, 404, 409 |
| PATCH | /productos/{id}/stock | Administrador | stock para fijar o delta para sumar y restar | 200, 400, 404, 409 quedaría por debajo de 0 |
| PATCH | /productos/{id}/estado | Administrador | activo: true o false | 200, 400, 404 |
| DELETE | /productos/{id} | Administrador | | 200 eliminado, 404, 409 ya tiene ventas |

### Añadidos

| Método | Ruta | Acceso | Cuerpo | Respuestas |
|---|---|---|---|---|
| GET | /anadidos | Administrador | | 200 todos los añadidos |
| POST | /anadidos | Administrador | nombre, precio | 201 creado, 400, 409 nombre repetido |
| PUT | /anadidos/{id} | Administrador | nombre, precio | 200, 400, 404, 409 |
| PATCH | /anadidos/{id}/estado | Administrador | activo: true o false | 200, 400, 404 |
| DELETE | /anadidos/{id} | Administrador | | 200 eliminado, 404 |
| GET | /productos/{id}/anadidos | Público | | 200 añadidos activos del producto, 404 |
| PUT | /productos/{id}/anadidos | Administrador | anadidos: lista de ids | 200 lista nueva, 400 algún añadido no existe, 404 |

### Pedidos, pago y comprobante

| Método | Ruta | Acceso | Cuerpo | Respuestas |
|---|---|---|---|---|
| POST | /pedidos | Cliente con token o mesa con encabezado X-Token-Mesa | tipo Domicilio o Recoger, direccion, lineas con idProducto, cantidad y opciones | 201 pedido con el total calculado en el servidor, 400, 401, 409 sin stock, 429 demasiados pedidos |
| GET | /pedidos | Ventas, Cocina, Administrador | ?estado=Pendiente | 200 pedidos con sus líneas, 400 estado inválido, 403 |
| PATCH | /pedidos/{id}/estado | Ventas, Cocina, Administrador | accion: rechazar, listo o entregar | 200, 400 acción inválida, 403 rol sin permiso, 404, 409 ya cambió de estado |
| POST | /pedidos/{id}/pago | Ventas, Administrador | metodoPago: Efectivo, Tarjeta, Transferencia o Nequi; valorRecibido en efectivo | 201 comprobante y pedido enviado a cocina, 400 dato inválido o efectivo insuficiente, 403, 404, 409 ya no está pendiente |
| GET | /pedidos/{id}/comprobante | Ventas, Administrador, el cliente dueño o la mesa con X-Token-Mesa | | 200 comprobante, 403, 404 sin comprobante |

Flujo del pedido: Pendiente, Ventas confirma el pago y nace el comprobante FAC-AAAA-NNNNNN, En preparacion, Cocina lo marca listo, Listo, Ventas lo entrega, Entregado. Desde Pendiente, Ventas puede rechazarlo. Al confirmar el pago se descuenta el stock y, en efectivo, se guardan el valor recibido y el cambio.

Precio calculado en el servidor: arepa Simple resta 200; cada añadido suma su precio guardado en la base de datos, por ejemplo carne 1000 y queso 500; bebida Pequeño resta 300 y Grande suma 500; el domicilio suma 2000 de envío. Un añadido inhabilitado no se cobra.

### Mesas

| Método | Ruta | Acceso | Respuestas |
|---|---|---|---|
| POST | /mesas/{codigo}/solicitud | Público, código del QR | 201 solicitud enviada |
| POST | /mesas/{codigo}/unirse | Público | 200 token de la mesa |
| GET | /mesas/atencion/{token} | Público | 200 estado de la atención |
| GET | /mesas | Ventas, Administrador | 200 mesas y solicitudes |
| POST | /mesas/{numero}/aprobar, rechazar, liberar o bloquear | Ventas, Administrador | 200, 404, 409 |

### Usuarios

| Método | Ruta | Acceso | Cuerpo | Respuestas |
|---|---|---|---|---|
| GET | /usuarios | Administrador | ?rol=Administrador, Ventas, Cocina o Cliente | 200 usuarios sin contraseña, 400 rol inválido |
| PATCH | /usuarios/{id}/password | Administrador | password de 8 a 72 caracteres | 200 contraseña actualizada, 400, 404 |
| PATCH | /usuarios/{id}/estado | Administrador | activo: true o false | 200 bloqueado o desbloqueado, 400, 404, 409 no puede bloquearse a sí mismo |

### Reportes

| Método | Ruta | Acceso | Parámetros | Respuestas |
|---|---|---|---|---|
| GET | /reportes/ventas | Administrador | desde y hasta con formato AAAA-MM-DD | 200 ingresos, pedidos entregados, unidades y productos más vendidos, 400 fecha inválida o rango al revés, 401, 403 |

## Errores comunes

| Código | Significado |
|---|---|
| 400 | Faltan datos o tienen un formato inválido. El campo `mensaje` explica cuál. |
| 401 | Falta el token, es inválido o venció, o la autenticación falló. |
| 403 | El rol no tiene permiso para la acción, o la cuenta está bloqueada. |
| 404 | El recurso o la ruta no existe. |
| 409 | Conflicto con los datos guardados: nombre o correo repetido, pedido ya cambiado, sin stock. |
| 429 | Demasiadas peticiones en poco tiempo. |
| 500 | Error del servidor. El detalle queda en la consola y no se muestra al cliente. |
