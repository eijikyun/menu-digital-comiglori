<?php

declare(strict_types=1);

/**
 * Manejo del dinero en centavos enteros, para no perder decimales con números de punto flotante.
 * Equivale al BigDecimal de Java: "4500.50" se guarda como 450050 centavos.
 */
final class Dinero
{
    /**
     * Convierte un precio en centavos. Acepta texto o número con máximo 2 decimales.
     * @param mixed $valor Precio recibido en el JSON o leído de la base de datos
     * @return int|null Centavos, o null si el valor no es un precio válido
     */
    public static function aCentavos(mixed $valor): ?int
    {
        if (is_int($valor)) {
            $valor = (string) $valor;
        } elseif (is_float($valor)) {
            // Un número del JSON se pasa a texto sin redondear para revisar sus decimales
            $valor = rtrim(rtrim(sprintf('%.6F', $valor), '0'), '.');
        }
        if (!is_string($valor) || !preg_match('/^([0-9]{1,8})(?:\.([0-9]{1,2}))?$/', trim($valor), $partes)) {
            return null;
        }
        $decimales = str_pad($partes[2] ?? '0', 2, '0');
        return (int) $partes[1] * 100 + (int) $decimales;
    }

    /**
     * Convierte centavos en el texto que entiende MySQL y que devuelve la API, por ejemplo "4500.50".
     * @param int $centavos Valor en centavos
     */
    public static function aTexto(int $centavos): string
    {
        return intdiv($centavos, 100) . '.' . str_pad((string) ($centavos % 100), 2, '0', STR_PAD_LEFT);
    }
}
