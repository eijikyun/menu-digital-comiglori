<p align="center">
  <img src="assets/portada-comiglori.jpg" alt="Menú Digital de Gestión Comiglori" width="100%">
</p>

# Menú Digital de Gestión Comiglori

Aplicación web para el restaurante Comiglori. El cliente consulta el menú y arma su pedido desde el celular, y el personal gestiona ventas, cocina, inventario y reportes.

Proyecto formativo del Tecnólogo en Análisis y Desarrollo de Software del SENA, ficha 3336061.

## Tecnologías

- Front-end: HTML5, CSS3 con Tailwind CSS y JavaScript con módulos ES
- Servidor: Node.js con Express
- Base de datos: MySQL 8
- Seguridad: contraseñas con bcrypt y sesiones con JWT

## Cómo ejecutarlo

Se necesita Node.js 24 o superior y MySQL 8 con su servicio encendido.

1. Instalar las dependencias: en la carpeta `backend`, ejecutar `npm install`.
2. Crear la base de datos: copiar `backend/.env.example` como `backend/.env` con los datos de MySQL y ejecutar `npm run crear-bd`. Para imprimir los códigos QR de las mesas, ejecutar después `npm run qr-mesas`.
3. Encender el servidor: ejecutar `npm start`. Queda en http://localhost:3000.
4. Abrir `index.html` en el navegador.

El menú del cliente funciona sin servidor. El ingreso del personal necesita el servidor encendido.

## Autor

Emanuel Alexander Arboleda Giraldo
