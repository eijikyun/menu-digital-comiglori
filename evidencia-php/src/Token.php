<?php

declare(strict_types=1);

/**
 * Token de sesión con el formato JWT, firmado con HMAC SHA-256.
 * Se escribió a mano para no depender de librerías externas.
 */
final class Token
{
    private const DURACION_SEGUNDOS = 8 * 60 * 60;

    /**
     * Crea un token con el id, el nombre y el rol del usuario.
     * @param array<string, mixed> $datos Datos públicos del usuario
     */
    public static function crear(array $datos): string
    {
        $encabezado = ['alg' => 'HS256', 'typ' => 'JWT'];
        $datos['iat'] = time();
        $datos['exp'] = time() + self::DURACION_SEGUNDOS;
        $partes = self::base64Url(json_encode($encabezado)) . '.' . self::base64Url(json_encode($datos));
        return $partes . '.' . self::base64Url(hash_hmac('sha256', $partes, self::secreto(), true));
    }

    /**
     * Comprueba la firma y la fecha de vencimiento. Devuelve los datos o null.
     * @param string $token Token recibido en el encabezado Authorization
     * @return array<string, mixed>|null
     */
    public static function verificar(string $token): ?array
    {
        $partes = explode('.', $token);
        if (count($partes) !== 3) {
            return null;
        }
        $firma = self::base64Url(hash_hmac('sha256', $partes[0] . '.' . $partes[1], self::secreto(), true));
        // hash_equals compara en tiempo constante
        if (!hash_equals($firma, $partes[2])) {
            return null;
        }
        $datos = json_decode(base64_decode(strtr($partes[1], '-_', '+/')), true);
        if (!is_array($datos) || ($datos['exp'] ?? 0) < time()) {
            return null;
        }
        return $datos;
    }

    /**
     * Lee el usuario del encabezado "Authorization: Bearer ..." o null si no hay token válido.
     * @return array<string, mixed>|null
     */
    public static function usuarioDeLaPeticion(): ?array
    {
        $encabezado = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
        if (!str_starts_with($encabezado, 'Bearer ')) {
            return null;
        }
        return self::verificar(substr($encabezado, 7));
    }

    /**
     * Exige un token válido y, si se indican, uno de los roles. Si no cumple, responde 401 o 403.
     * @param string ...$roles Roles permitidos; vacío significa cualquier rol
     * @return array<string, mixed>
     */
    public static function exigir(string ...$roles): array
    {
        $usuario = self::usuarioDeLaPeticion();
        if ($usuario === null) {
            Respuesta::json(401, ['mensaje' => 'Debes iniciar sesión']);
        }
        if ($roles && !in_array($usuario['rol'], $roles, true)) {
            Respuesta::json(403, ['mensaje' => 'Tu rol no tiene permiso para esta acción']);
        }
        return $usuario;
    }

    private static function secreto(): string
    {
        $secreto = Entorno::leer('JWT_SECRET');
        if (strlen($secreto) < 16) {
            throw new RuntimeException('Falta JWT_SECRET en el archivo .env');
        }
        return $secreto;
    }

    private static function base64Url(string $texto): string
    {
        return rtrim(strtr(base64_encode($texto), '+/', '-_'), '=');
    }
}
