<?php

declare(strict_types=1);

/**
 * Reporte de ventas para el Administrador (RF-10). Una venta es un pedido Entregado.
 */
final class ReporteControlador
{
    /**
     * GET /reportes/ventas?desde=2026-12-01&hasta=2026-12-31. Totales y productos más vendidos del rango.
     */
    public static function ventas(): void
    {
        Token::exigir('Administrador');
        $desde = self::fecha($_GET['desde'] ?? null, 'desde');
        $hasta = self::fecha($_GET['hasta'] ?? null, 'hasta');
        if ($desde > $hasta) {
            Respuesta::json(400, ['mensaje' => 'La fecha desde no puede ser mayor que la fecha hasta']);
        }
        $rango = [$desde . ' 00:00:00', $hasta . ' 23:59:59'];

        $resumen = BaseDatos::fila(
            "SELECT COUNT(*) AS pedidos, COALESCE(SUM(total), 0) AS total FROM pedidos
             WHERE estado = 'Entregado' AND fecha BETWEEN ? AND ?",
            $rango
        );
        $masVendidos = BaseDatos::filas(
            "SELECT p.nombre_producto, SUM(d.cantidad) AS unidades, SUM(d.subtotal) AS vendido
             FROM detalle_pedidos d
             JOIN pedidos pe ON pe.id_pedido = d.id_pedido
             JOIN productos p ON p.id_producto = d.id_producto
             WHERE pe.estado = 'Entregado' AND pe.fecha BETWEEN ? AND ?
             GROUP BY p.id_producto, p.nombre_producto ORDER BY unidades DESC LIMIT 5",
            $rango
        );
        Respuesta::json(200, [
            'desde' => $desde,
            'hasta' => $hasta,
            'pedidos_entregados' => (int) $resumen['pedidos'],
            'total_vendido' => Dinero::aTexto((int) Dinero::aCentavos((string) $resumen['total'])),
            'mas_vendidos' => $masVendidos,
        ]);
    }

    /**
     * Revisa que el valor sea una fecha real con formato AAAA-MM-DD, o responde 400.
     */
    private static function fecha(mixed $valor, string $campo): string
    {
        $texto = is_string($valor) ? $valor : '';
        $fecha = DateTime::createFromFormat('!Y-m-d', $texto);
        if ($fecha === false || $fecha->format('Y-m-d') !== $texto) {
            Respuesta::json(400, ['mensaje' => 'La fecha ' . $campo . ' debe tener el formato AAAA-MM-DD']);
        }
        return $texto;
    }
}
