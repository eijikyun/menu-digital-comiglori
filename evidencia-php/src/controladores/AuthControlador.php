<?php

declare(strict_types=1);

/**
 * Servicio de registro e inicio de sesión. Es el caso de la evidencia AA5-EV01 y EV02:
 * recibe usuario y contraseña; si son correctos responde autenticación satisfactoria,
 * y si no, devuelve error en la autenticación.
 */
final class AuthControlador
{
    private const CORREO = '/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/';
    private const NOMBRE = '/^[A-Za-zÁÉÍÓÚÑáéíóúñü ]{2,50}$/u';
    private const TELEFONO = '/^3[0-9]{9}$/';

    /**
     * POST /auth/registro. Crea una cuenta de cliente con la contraseña cifrada con bcrypt.
     */
    public static function registro(): void
    {
        $datos = Respuesta::cuerpo();
        $nombres = trim((string) ($datos['nombres'] ?? ''));
        $apellidos = trim((string) ($datos['apellidos'] ?? ''));
        $email = strtolower(trim((string) ($datos['email'] ?? '')));
        $telefono = trim((string) ($datos['telefono'] ?? ''));
        $password = (string) ($datos['password'] ?? '');

        $error = self::validarRegistro($nombres, $apellidos, $email, $telefono, $password);
        if ($error !== null) {
            Respuesta::json(400, ['mensaje' => $error]);
        }
        if (BaseDatos::fila('SELECT id_usuario FROM usuarios WHERE email = ?', [$email]) !== null) {
            Respuesta::json(409, ['mensaje' => 'Ya existe una cuenta con ese correo']);
        }

        // password_hash con BCRYPT genera el mismo tipo de hash que usa el proyecto en Node
        BaseDatos::ejecutar(
            "INSERT INTO usuarios (nombres, apellidos, email, password_hash, telefono, id_rol)
             SELECT ?, ?, ?, ?, ?, id_rol FROM roles WHERE nombre_rol = 'Cliente'",
            [$nombres, $apellidos, $email, password_hash($password, PASSWORD_BCRYPT), $telefono]
        );
        $usuario = self::buscarPorEmail($email);
        Respuesta::json(201, [
            'mensaje' => 'Registro exitoso',
            'usuario' => self::datosPublicos($usuario),
        ]);
    }

    /**
     * POST /auth/login. Comprueba el correo y la contraseña y entrega un token.
     */
    public static function login(): void
    {
        $datos = Respuesta::cuerpo();
        $email = $datos['email'] ?? null;
        $password = $datos['password'] ?? null;
        if (!is_string($email) || !is_string($password) || trim($email) === '' || $password === '') {
            Respuesta::json(400, ['mensaje' => 'Escribe el correo y la contraseña']);
        }

        $usuario = self::buscarPorEmail(strtolower(trim($email)));
        // El mismo mensaje para correo o contraseña incorrectos, sin dar pistas
        if ($usuario === null || !password_verify($password, $usuario['password_hash'])) {
            Respuesta::json(401, ['mensaje' => 'Error en la autenticación']);
        }
        if (!(bool) $usuario['activo']) {
            Respuesta::json(403, ['mensaje' => 'El usuario está bloqueado']);
        }

        $publicos = self::datosPublicos($usuario);
        Respuesta::json(200, [
            'mensaje' => 'Autenticación satisfactoria',
            'token' => Token::crear($publicos),
            'usuario' => $publicos,
        ]);
    }

    /**
     * GET /auth/perfil. Devuelve el usuario dueño del token.
     */
    public static function perfil(): void
    {
        $usuario = Token::exigir();
        Respuesta::json(200, [
            'usuario' => ['id' => $usuario['id'], 'nombre' => $usuario['nombre'], 'rol' => $usuario['rol']],
        ]);
    }

    /**
     * Revisa los campos en orden y devuelve el mensaje del primer error, o null si todo es válido.
     */
    private static function validarRegistro(
        string $nombres,
        string $apellidos,
        string $email,
        string $telefono,
        string $password
    ): ?string {
        if (!preg_match(self::NOMBRE, $nombres)) {
            return 'Escribe tus nombres, solo letras';
        }
        if (!preg_match(self::NOMBRE, $apellidos)) {
            return 'Escribe tus apellidos, solo letras';
        }
        if (!preg_match(self::CORREO, $email) || strlen($email) > 150) {
            return 'El correo no es válido';
        }
        if (!preg_match(self::TELEFONO, $telefono)) {
            return 'El celular debe tener 10 dígitos y empezar por 3';
        }
        if (strlen($password) < 8 || strlen($password) > 72) {
            return 'La contraseña debe tener entre 8 y 72 caracteres';
        }
        return null;
    }

    /**
     * @return array<string, mixed>|null Usuario con el nombre de su rol
     */
    private static function buscarPorEmail(string $email): ?array
    {
        return BaseDatos::fila(
            'SELECT u.id_usuario, u.nombres, u.password_hash, u.activo, r.nombre_rol
             FROM usuarios u JOIN roles r ON r.id_rol = u.id_rol WHERE u.email = ?',
            [$email]
        );
    }

    /**
     * Datos que pueden salir en la respuesta y en el token; nunca el hash de la contraseña.
     * @param array<string, mixed> $usuario Fila de la base de datos
     * @return array<string, mixed>
     */
    private static function datosPublicos(array $usuario): array
    {
        return ['id' => (int) $usuario['id_usuario'], 'nombre' => $usuario['nombres'], 'rol' => $usuario['nombre_rol']];
    }
}
