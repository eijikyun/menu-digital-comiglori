# Endpoints de la API PHP del Menú Digital

Dirección base en el equipo local: `http://127.0.0.1:8088/api/v1`

Todas las respuestas son JSON. Las rutas protegidas piden el encabezado `Authorization: Bearer <token>`, con el token que entrega el inicio de sesión. Los precios viajan como texto con 2 decimales, por ejemplo `"4500.50"`.

## Caso de registro e inicio de sesión, AA5-EV01 y EV02

| Método | Ruta | Acceso | Cuerpo | Respuestas |
|---|---|---|---|---|
| POST | /auth/registro | Público | nombres, apellidos, email, telefono, password | 201 Registro exitoso, 400 dato inválido, 409 correo repetido |
| POST | /auth/login | Público | email, password | 200 Autenticación satisfactoria y token, 400 faltan datos, 401 Error en la autenticación, 403 usuario bloqueado |
| GET | /auth/perfil | Con token | | 200 usuario, 401 sin token o token inválido |

## Servicios del proyecto, AA5-EV03 y EV04

### Catálogo

| Método | Ruta | Acceso | Cuerpo | Respuestas |
|---|---|---|---|---|
| GET | /categorias | Público | | 200 categorías activas |
| GET | /productos | Público | ?categoria=id opcional | 200 productos activos, 400 categoría no numérica |
| GET | /productos/{id} | Público | | 200 producto, 400 id inválido, 404 no existe |
| POST | /productos | Administrador | nombre_producto, descripcion, subcategoria, tipo, precio, stock, imagen, id_categoria | 201 creado, 400 dato inválido, 401, 403, 409 nombre repetido |
| PUT | /productos/{id} | Administrador | igual que POST | 200 actualizado, 400, 401, 403, 404, 409 |
| PATCH | /productos/{id}/stock | Administrador | stock | 200, 400 fuera de 0 a 9999, 404 |
| PATCH | /productos/{id}/estado | Administrador | activo: true o false | 200 habilitado o inhabilitado, 400, 404 |
| DELETE | /productos/{id} | Administrador | | 200 eliminado, 404, 409 tiene pedidos |

### Pedidos

| Método | Ruta | Acceso | Cuerpo | Respuestas |
|---|---|---|---|---|
| POST | /pedidos | Cliente | tipo_pedido Domicilio o Recoger, direccion_entrega, lineas con id_producto, cantidad, opciones y nota | 201 pedido con el total calculado en el servidor, 400 dato inválido, 401, 403, 409 sin stock, 429 más de 3 pendientes |
| GET | /pedidos | Ventas, Cocina, Administrador | ?estado=Pendiente,Listo | 200 pedidos con sus líneas, 400 estado inválido, 401, 403 |
| GET | /pedidos/{id} | Con token; el cliente solo ve los suyos | | 200, 403, 404 |
| PATCH | /pedidos/{id}/estado | Ventas, Cocina, Administrador | accion: aceptar, rechazar, listo o entregar | 200, 400 acción inválida, 403 rol sin permiso, 404, 409 el pedido no está en el estado necesario o no hay stock |

Flujo del pedido: Pendiente, aceptar (Ventas) a En preparacion, listo (Cocina) a Listo, entregar (Ventas) a Entregado. Desde Pendiente, rechazar (Ventas) a Rechazado. Al aceptar se descuenta el stock.

Opciones de precio, calculadas en el servidor: arepa Simple resta 200; adicional carne suma 1000 y queso 500; bebida Pequeño resta 300 y Grande suma 500; el domicilio suma 2000 de envío.

### Reportes

| Método | Ruta | Acceso | Parámetros | Respuestas |
|---|---|---|---|---|
| GET | /reportes/ventas | Administrador | desde y hasta con formato AAAA-MM-DD | 200 pedidos entregados, total vendido y 5 productos más vendidos, 400 fecha inválida o rango al revés, 401, 403 |

## Errores comunes

| Código | Significado |
|---|---|
| 400 | Faltan datos o tienen un formato inválido. El campo `mensaje` explica cuál. |
| 401 | Falta el token, es inválido o venció, o la autenticación falló. |
| 403 | El rol no tiene permiso para la acción. |
| 404 | El recurso o la ruta no existe. |
| 405 | La ruta existe, pero con otro método. |
| 409 | Conflicto con los datos guardados: nombre o correo repetido, pedido ya cambiado, sin stock. |
| 500 | Error del servidor. El detalle queda en la consola y no se muestra al cliente. |
