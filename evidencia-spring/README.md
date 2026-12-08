# Menú Digital Comiglori: módulo de productos con Spring Boot

> **Aviso:** versión hecha para la evidencia GA7-220501096-AA3. El proyecto completo funciona con Node.js.

Módulo de gestión del menú del restaurante Comiglori. Usa Spring Boot sobre la misma base de datos
`menu_digital_db` y no cambia ninguna tabla.

## Qué hace

| Función | Método | Dirección, bajo `/menu` |
|---|---|---|
| Ver el inventario y filtrar por nombre, categoría y estado | GET | `/productos` |
| Formulario de producto nuevo | GET | `/productos/nuevo` |
| Crear un producto con su foto | POST | `/productos` |
| Formulario de edición | GET | `/productos/editar?id=` |
| Actualizar un producto | POST | `/productos/editar?id=` |
| Sumar o restar una unidad de stock | POST | `/productos/stock` |
| Habilitar o inhabilitar | POST | `/productos/estado` |
| Eliminar, solo si el producto nunca se vendió | POST | `/productos/eliminar` |

Las pantallas siguen el prototipo de inventario, nuevo producto y editar producto del diseño COMIGLORI.

## Frameworks y herramientas

- **Spring Boot** con Tomcat integrado.
- **Spring MVC** para los controladores.
- **Spring Data JPA** con Hibernate para los datos.
- **Bean Validation** para las validaciones de los formularios.
- **JSP y JSTL** para las vistas.
- **Maven** para las librerías y la compilación.
- **Java 21** y **MySQL 8**.

## Estructura

| Paquete o carpeta | Contenido |
|---|---|
| `co.comiglori.menu.modelo` | `Producto` y `Categoria`, las clases de las tablas |
| `co.comiglori.menu.repositorio` | Consultas con Spring Data |
| `co.comiglori.menu.servicio` | Reglas de los productos y de las fotos |
| `co.comiglori.menu.controlador` | Peticiones, formulario, validaciones y errores |
| `co.comiglori.menu.config` | Dirección de las fotos subidas |
| `src/main/webapp/WEB-INF/vistas` | Pantallas JSP |
| `src/main/resources` | Configuración, mensajes y estilos |

Nombres: paquetes en minúscula, clases en `PascalCase`, métodos y variables en `camelCase`, constantes en
`MAYUSCULAS_CON_GUION_BAJO`, nombres en español y líneas de máximo 120 caracteres.

## Validaciones

| Campo | Regla |
|---|---|
| Nombre | De 2 a 100 caracteres, letras, números y los signos `. , ' & -`, sin repetirse |
| Descripción | Máximo 255 caracteres |
| Subcategoría | Máximo 50 caracteres, con los mismos signos del nombre |
| Tipo | Arepa, Bebida o Simple |
| Categoría | Debe existir y estar activa |
| Precio | Número de 1 a 1000000, con máximo 2 decimales |
| Stock | Número entero de 0 a 100000 |
| Foto | Obligatoria al crear, JPG o PNG de máximo 2 MB. Se revisa el contenido, no solo el nombre |

## Cómo ejecutarlo

Se necesita Windows con PowerShell y Git, JDK 21, Maven 3.9 y MySQL en marcha con la base `menu_digital_db`,
creada con el script `database/menu_digital_db.sql`. La primera vez Maven descarga las librerías.

Los datos de acceso se leen de las variables `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASS`.
El script las toma de `..\backend\.env`. No hay contraseñas en el código.

Desde la carpeta `evidencia-spring`:

```powershell
powershell -ExecutionPolicy Bypass -File .\ejecutar.ps1
```

Las rutas por defecto del script son las del equipo de desarrollo. En otro equipo se indican con los parámetros
`-Jdk`, `-Maven`, `-Repositorio` y `-RutaEnv`.

Abrir `http://127.0.0.1:8086/menu/`. Para detener, `Ctrl+C`.

## Pruebas automáticas

Están en `src/test` y usan JUnit 5 y Mockito. No necesitan la base de datos. Se ejecutan desde esta carpeta con
`mvn test`.

## Fotos subidas

Se guardan en la carpeta `fotos-subidas`, que no se sube al repositorio, y en la base queda su ruta.
El proyecto en Node.js usa la misma base, por lo que muestra esos productos pero sin la foto.

## Seguridad

El módulo **no pide usuario ni contraseña** porque la evidencia no lo solicita, y no tiene protección contra
envíos desde otras páginas, conocida como CSRF. Solo escucha en `127.0.0.1`, es decir en el mismo equipo,
lo que reduce el riesgo pero no lo evita: otra página abierta en ese navegador podría enviarle peticiones.
La protección queda pendiente. No se debe publicar ni abrir a la red.

## Lo que no incluye

Administrar categorías, características y añadidos de un producto, que aparecen en el prototipo y quedan para
una versión posterior.

## Versionamiento

El código se versiona con Git en la rama `evidencia-spring`, creada a partir de `modulo-menu`, dentro de la
carpeta `evidencia-spring/`. Los compilados y las fotos subidas quedan fuera con `.gitignore`.
