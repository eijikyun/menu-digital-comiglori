# Usuarios de prueba

Cuentas del personal para probar el inicio de sesión en un equipo de desarrollo. Las contraseñas se guardan en la base de datos solo como hash bcrypt.

| Correo | Rol | Contraseña de prueba |
|---|---|---|
| admin@comiglori.com | Administrador | Cg-xO_fDuw |
| ventas@comiglori.com | Ventas | Cg-Me0mGJw |
| cocina@comiglori.com | Cocina | Cg-1DOOYKk |
| ventas2@comiglori.com | Ventas | Cg-64mOhLU |

Para crear un usuario nuevo, genera el hash con `npm run hash -- "contraseña"` dentro de la carpeta backend y guárdalo en la columna password_hash.
