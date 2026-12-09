<?php

declare(strict_types=1);

/**
 * Consulta de las categorías del menú.
 */
final class CategoriaControlador
{
    /**
     * GET /categorias. Lista las categorías activas. Es pública.
     */
    public static function listar(): void
    {
        $categorias = BaseDatos::filas(
            'SELECT id_categoria, nombre_categoria, descripcion FROM categorias WHERE activo = 1
             ORDER BY id_categoria'
        );
        Respuesta::json(200, ['categorias' => $categorias]);
    }
}
