# API REST del Menú Digital en PHP

Versión en PHP de los servicios web del proyecto Menú Digital de Gestión del restaurante Comiglori, hecha para las evidencias GA7-220501096-AA5 del SENA. Usa la misma base de datos `menu_digital_db` del proyecto y no cambia sus tablas. El proyecto principal sigue en Node.js; esta carpeta vive en la rama `evidencia-php`.

## Qué incluye

- Registro, inicio de sesión y perfil con token JWT firmado con HMAC SHA-256. Es el caso de la AA5-EV01 y EV02.
- Servicios del proyecto: categorías, CRUD de productos, pedidos con el precio calculado en el servidor, flujo de Ventas y Cocina y reporte de ventas.
- PDO con sentencias preparadas, contraseñas con bcrypt y dinero en centavos enteros para no perder decimales.
- Colecciones de Postman con pruebas automáticas en `postman/`, ejecutables también con Newman.

La lista de rutas está en [ENDPOINTS.md](ENDPOINTS.md).

## Estructura

```
evidencia-php/
  public/index.php          punto de entrada y tabla de rutas
  src/Entorno.php           lee el archivo .env
  src/BaseDatos.php         conexión PDO y consultas preparadas
  src/Respuesta.php         lectura del JSON y respuestas
  src/Token.php             creación y verificación del token
  src/Dinero.php            precios en centavos
  src/Enrutador.php         método y ruta hacia el controlador
  src/controladores/        Auth, Categoria, Producto, Pedido y Reporte
  postman/                  colecciones y entorno de ejemplo
  pruebas/                  Newman e informes de las ejecuciones
```

## Cómo se ejecuta

1. Tener MySQL 8 encendido con la base `menu_digital_db`, creada con `database/menu_digital_db.sql`.
2. Tener PHP 8.4 con las extensiones `pdo_mysql` y `mbstring` activas.
3. Tener el archivo `backend/.env` con `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS` y `JWT_SECRET`. Hay una plantilla en `backend/.env.example`.
4. En PowerShell:

```powershell
.\evidencia-php\ejecutar.ps1
```

La API queda en `http://127.0.0.1:8088/api/v1`.

## Pruebas

En Postman se importan las dos colecciones de `postman/` y el entorno `entorno.ejemplo.json`, al que se le agregan las contraseñas de prueba del personal. Después se ejecuta la colección completa con Run collection.

Desde la terminal, con el entorno local `postman/entorno.local.json`, que no se sube al repositorio:

```powershell
cd evidencia-php\pruebas
npm install
npm run caso
npm run proyecto
```

Los resultados quedan en `pruebas/informes/` en formato JUnit y de consola.

Las pruebas crean clientes con correo `@comiglori.test` y productos llamados `Arepa prueba` o `Producto prueba`. Para borrarlos de `menu_digital_db` al terminar, ejecuta `pruebas/limpiar-datos-prueba.sql` en MySQL Workbench.
