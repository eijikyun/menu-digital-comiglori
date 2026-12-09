<?php

declare(strict_types=1);

/**
 * Ayudas para leer la petición y responder en JSON.
 */
final class Respuesta
{
    /**
     * Envía el código HTTP y los datos en JSON, y termina la petición.
     * @param int $estado Código HTTP
     * @param array<string, mixed> $datos Cuerpo de la respuesta
     */
    public static function json(int $estado, array $datos): never
    {
        http_response_code($estado);
        echo json_encode($datos, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        exit;
    }

    /**
     * Lee el cuerpo JSON de la petición. Si no es JSON válido responde 400.
     * @return array<string, mixed>
     */
    public static function cuerpo(): array
    {
        $texto = file_get_contents('php://input');
        if ($texto === false || trim($texto) === '') {
            return [];
        }
        $datos = json_decode($texto, true);
        if (!is_array($datos)) {
            self::json(400, ['mensaje' => 'El cuerpo debe ser un JSON válido']);
        }
        return $datos;
    }

    /**
     * Convierte el id de la ruta en entero positivo o responde 400.
     * @param string $texto Valor tomado de la URL
     */
    public static function id(string $texto): int
    {
        if (!preg_match('/^[1-9][0-9]{0,9}$/', $texto)) {
            self::json(400, ['mensaje' => 'El id debe ser un número entero positivo']);
        }
        return (int) $texto;
    }
}
