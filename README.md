# Menú Digital de Gestión Comiglori

Aplicación web para el restaurante Comiglori. El cliente consulta el menú y arma su pedido desde el celular, y el personal gestiona ventas, cocina, inventario y reportes.

Proyecto formativo del Tecnólogo en Análisis y Desarrollo de Software del SENA, ficha 3336061.

## Tecnologías

- Front-end: HTML5, CSS3 con Tailwind CSS y JavaScript con módulos ES
- Servidor: Node.js con Express
- Base de datos: MySQL 8
- Seguridad: contraseñas con bcrypt y sesiones con JWT

## Cómo ejecutarlo

1. Crear la base de datos: copiar `backend/.env.example` como `backend/.env` con los datos de MySQL y, en la carpeta `backend`, ejecutar `npm install` y `npm run crear-bd`.
2. Encender el servidor: en la carpeta `backend`, ejecutar `npm install` y luego `npm start`. Queda en http://localhost:3000.
3. Abrir `index.html` en el navegador.

El menú del cliente funciona sin servidor. El ingreso del personal necesita el servidor encendido.

## Autor

Emanuel Alexander Arboleda Giraldo
