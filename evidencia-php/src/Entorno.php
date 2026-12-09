<?php

declare(strict_types=1);

/**
 * Lee las variables de conexión y el secreto del token desde el archivo .env del backend.
 * El archivo no está en el repositorio; su ruta llega en la variable RUTA_ENV.
 */
final class Entorno
{
    /** @var array<string, string> Valores leídos del archivo */
    private static array $valores = [];

    /**
     * Carga el archivo indicado en RUTA_ENV, o ../backend/.env si no se indicó.
     */
    public static function cargar(): void
    {
        $ruta = getenv('RUTA_ENV') ?: __DIR__ . '/../../backend/.env';
        if (!is_file($ruta)) {
            return;
        }
        foreach (file($ruta, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $linea) {
            // Se ignoran los comentarios y las líneas sin signo igual
            if (str_starts_with(trim($linea), '#') || !str_contains($linea, '=')) {
                continue;
            }
            [$clave, $valor] = explode('=', $linea, 2);
            self::$valores[trim($clave)] = trim($valor);
        }
    }

    /**
     * Devuelve una variable; primero busca en el sistema y después en el archivo.
     * @param string $clave Nombre de la variable
     * @param string $porDefecto Valor si no existe
     */
    public static function leer(string $clave, string $porDefecto = ''): string
    {
        $sistema = getenv($clave);
        if ($sistema !== false && $sistema !== '') {
            return $sistema;
        }
        return self::$valores[$clave] ?? $porDefecto;
    }
}
