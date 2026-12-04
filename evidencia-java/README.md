# Menú Digital Comiglori: módulo en Java

> **AVISO: Versión hecha solo para la evidencia GA7-220501096-AA2; el proyecto funciona con Node.js.**

Módulo M1, Gestión del menú, con Java, JDBC, servlets y JSP sobre la misma base de datos `menu_digital_db`.
No cambia la base de datos.

## Qué hace

| Operación | Método | Dirección (bajo `/menu`) |
|---|---|---|
| Listar y filtrar por nombre, categoría y estado | GET | `/productos?q=&categoria=&estado=` |
| Formulario de producto nuevo | GET | `/productos/nuevo` |
| Crear (insertar) | POST | `/productos` |
| Formulario de edición | GET | `/productos/editar?id=` |
| Actualizar | POST | `/productos/editar` |
| Cambiar stock (`delta` suma o resta, `stock` fija el valor) | POST | `/productos/stock` |
| Habilitar o inhabilitar | POST | `/productos/estado` |
| Eliminar (solo si nunca se vendió) | POST | `/productos/eliminar` |

Las reglas y los mensajes de validación son los mismos del proyecto en Node.js.

## Estructura y nombres

- `co.comiglori.menu.modelo`: `Producto` y `Categoria`.
- `co.comiglori.menu.dao`: `ProductoDAO`, la única clase con SQL (usa `PreparedStatement`).
- `co.comiglori.menu.util`: `ConexionBD` (JDBC con `DriverManager`) y `ValidadorProducto`.
- `co.comiglori.menu.controlador`: servlets `ProductoServlet` y `AccionProductoServlet`, y su base `ServletBase`.
- `web/WEB-INF/vistas`: JSP con JSTL; cabecera y pie se incluyen con `jsp:include`.

Estándares de nombramiento: paquetes en minúscula, clases en `PascalCase`, métodos y variables en `camelCase`,
constantes en `MAYUSCULAS_CON_GUION_BAJO`, nombres en español y líneas de máximo 120 caracteres.

## Requisitos

- Windows con PowerShell y Git.
- JDK 21.
- Apache Tomcat 10.1 descomprimido (Servlet 6, paquetes `jakarta.*`).
- En una misma carpeta: MySQL Connector/J y los dos `.jar` de JSTL 3 (API e implementación).
- MySQL 8 en marcha con la base `menu_digital_db` (script `database/menu_digital_db.sql` del proyecto).

Las rutas por defecto de los scripts son las del equipo de desarrollo. En otro equipo se indican con los
parámetros `-Jdk`, `-Tomcat` y `-Librerias`. No se usa Maven.

## Conexión a la base de datos

Se usan las variables de entorno `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASS`. `ejecutar.ps1` las toma
de `..\backend\.env` (o del repositorio principal si esta carpeta es un worktree) o del archivo que se pase en
`-RutaEnv`. Los valores no se imprimen y no hay contraseñas en el código.

## Compilar y ejecutar

Desde la carpeta `evidencia-java`:

```powershell
# Solo compilar: genera build\menu.war
powershell -ExecutionPolicy Bypass -File .\compilar.ps1

# Compilar, desplegar y arrancar Tomcat
powershell -ExecutionPolicy Bypass -File .\ejecutar.ps1

# Con otro archivo de variables
powershell -ExecutionPolicy Bypass -File .\ejecutar.ps1 -RutaEnv C:\ruta\.env
```

Abrir `http://127.0.0.1:8085/menu/`. Para detener, `Ctrl+C`. Los registros quedan en `build\tomcat\logs`.

## Seguridad

El módulo **no pide usuario ni contraseña** porque la evidencia no lo solicita. Por eso Tomcat escucha **solo en
127.0.0.1, puerto 8085** (`tomcat/server.xml`) y solo se puede usar desde el mismo equipo. No se debe publicar
ni abrir a la red.

## Versionamiento

El código se versiona con Git en la rama `evidencia-java`, creada a partir de `modulo-menu`, dentro de la carpeta
`evidencia-java/`. Los compilados quedan fuera del repositorio con `.gitignore`.
