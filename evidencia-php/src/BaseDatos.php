<?php

declare(strict_types=1);

/**
 * Conexión única a MySQL con PDO. Todas las consultas usan sentencias preparadas.
 */
final class BaseDatos
{
    private static ?PDO $conexion = null;

    /**
     * Abre la conexión la primera vez y la reutiliza en el resto de la petición.
     */
    public static function conexion(): PDO
    {
        if (self::$conexion === null) {
            $dsn = sprintf(
                'mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
                Entorno::leer('DB_HOST', 'localhost'),
                Entorno::leer('DB_PORT', '3306'),
                Entorno::leer('DB_NAME', 'menu_digital_db')
            );
            self::$conexion = new PDO($dsn, Entorno::leer('DB_USER', 'root'), Entorno::leer('DB_PASS'), [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                // Los DECIMAL llegan como texto: así el precio no pierde centavos
                PDO::ATTR_EMULATE_PREPARES => false,
                PDO::ATTR_STRINGIFY_FETCHES => false,
            ]);
        }
        return self::$conexion;
    }

    /**
     * Ejecuta una consulta preparada y devuelve todas las filas.
     * @param string $sql Consulta con signos de interrogación
     * @param array<int, mixed> $parametros Valores en orden
     * @return array<int, array<string, mixed>>
     */
    public static function filas(string $sql, array $parametros = []): array
    {
        $sentencia = self::conexion()->prepare($sql);
        $sentencia->execute($parametros);
        return $sentencia->fetchAll();
    }

    /**
     * Ejecuta una consulta preparada y devuelve la primera fila o null.
     * @param string $sql Consulta con signos de interrogación
     * @param array<int, mixed> $parametros Valores en orden
     * @return array<string, mixed>|null
     */
    public static function fila(string $sql, array $parametros = []): ?array
    {
        $filas = self::filas($sql, $parametros);
        return $filas[0] ?? null;
    }

    /**
     * Ejecuta INSERT, UPDATE o DELETE y devuelve cuántas filas cambiaron.
     * @param string $sql Consulta con signos de interrogación
     * @param array<int, mixed> $parametros Valores en orden
     */
    public static function ejecutar(string $sql, array $parametros = []): int
    {
        $sentencia = self::conexion()->prepare($sql);
        $sentencia->execute($parametros);
        return $sentencia->rowCount();
    }
}
