<?php

declare(strict_types=1);

/**
 * CRUD de productos del menú. Consultar es público; crear, editar y borrar es solo del Administrador.
 */
final class ProductoControlador
{
    private const TIPOS = ['Arepa', 'Bebida', 'Simple'];
    private const COLUMNAS = 'p.id_producto, p.nombre_producto, p.descripcion, p.subcategoria, p.tipo, p.precio,
        p.stock, p.imagen, p.activo, p.id_categoria, c.nombre_categoria';

    /**
     * GET /productos. Lista los productos activos; con ?categoria=2 filtra por categoría.
     */
    public static function listar(): void
    {
        $sql = 'SELECT ' . self::COLUMNAS . ' FROM productos p
                JOIN categorias c ON c.id_categoria = p.id_categoria WHERE p.activo = 1';
        $parametros = [];
        if (isset($_GET['categoria'])) {
            $sql .= ' AND p.id_categoria = ?';
            $parametros[] = Respuesta::id((string) $_GET['categoria']);
        }
        $filas = BaseDatos::filas($sql . ' ORDER BY p.id_categoria, p.nombre_producto', $parametros);
        Respuesta::json(200, ['productos' => array_map([self::class, 'formatear'], $filas)]);
    }

    /**
     * GET /productos/{id}. Devuelve un producto o 404.
     */
    public static function obtener(string $id): void
    {
        Respuesta::json(200, ['producto' => self::formatear(self::buscar(Respuesta::id($id)))]);
    }

    /**
     * POST /productos. Crea un producto después de validar todos los campos.
     */
    public static function crear(): void
    {
        Token::exigir('Administrador');
        $producto = self::validar(Respuesta::cuerpo());
        self::exigirNombreLibre($producto['nombre'], 0);
        BaseDatos::ejecutar(
            'INSERT INTO productos
             (nombre_producto, descripcion, subcategoria, tipo, precio, stock, imagen, id_categoria)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            array_values($producto)
        );
        $nuevo = self::buscar((int) BaseDatos::conexion()->lastInsertId());
        Respuesta::json(201, ['mensaje' => 'Producto creado', 'producto' => self::formatear($nuevo)]);
    }

    /**
     * PUT /productos/{id}. Reemplaza todos los datos editables de un producto.
     */
    public static function actualizar(string $id): void
    {
        Token::exigir('Administrador');
        $idProducto = Respuesta::id($id);
        self::buscar($idProducto);
        $producto = self::validar(Respuesta::cuerpo());
        self::exigirNombreLibre($producto['nombre'], $idProducto);
        BaseDatos::ejecutar(
            'UPDATE productos SET nombre_producto = ?, descripcion = ?, subcategoria = ?, tipo = ?, precio = ?,
             stock = ?, imagen = ?, id_categoria = ? WHERE id_producto = ?',
            [...array_values($producto), $idProducto]
        );
        $actualizado = self::formatear(self::buscar($idProducto));
        Respuesta::json(200, ['mensaje' => 'Producto actualizado', 'producto' => $actualizado]);
    }

    /**
     * PATCH /productos/{id}/stock. Cambia solo las unidades disponibles. Cuerpo: {"stock": 10}.
     */
    public static function cambiarStock(string $id): void
    {
        Token::exigir('Administrador');
        $idProducto = Respuesta::id($id);
        self::buscar($idProducto);
        $stock = Respuesta::cuerpo()['stock'] ?? null;
        if (!is_int($stock) || $stock < 0 || $stock > 9999) {
            Respuesta::json(400, ['mensaje' => 'El stock debe ser un entero entre 0 y 9999']);
        }
        BaseDatos::ejecutar('UPDATE productos SET stock = ? WHERE id_producto = ?', [$stock, $idProducto]);
        $actualizado = self::formatear(self::buscar($idProducto));
        Respuesta::json(200, ['mensaje' => 'Stock actualizado', 'producto' => $actualizado]);
    }

    /**
     * PATCH /productos/{id}/estado. Habilita o inhabilita el producto. Cuerpo: {"activo": false}.
     */
    public static function cambiarEstado(string $id): void
    {
        Token::exigir('Administrador');
        $idProducto = Respuesta::id($id);
        self::buscar($idProducto);
        $activo = Respuesta::cuerpo()['activo'] ?? null;
        if (!is_bool($activo)) {
            Respuesta::json(400, ['mensaje' => 'El campo activo debe ser true o false']);
        }
        BaseDatos::ejecutar('UPDATE productos SET activo = ? WHERE id_producto = ?', [(int) $activo, $idProducto]);
        $mensaje = $activo ? 'Producto habilitado' : 'Producto inhabilitado';
        Respuesta::json(200, ['mensaje' => $mensaje, 'producto' => self::formatear(self::buscar($idProducto))]);
    }

    /**
     * DELETE /productos/{id}. Borra el producto solo si nunca se ha vendido.
     */
    public static function eliminar(string $id): void
    {
        Token::exigir('Administrador');
        $idProducto = Respuesta::id($id);
        self::buscar($idProducto);
        $ventas = BaseDatos::fila('SELECT COUNT(*) AS total FROM detalle_pedidos WHERE id_producto = ?', [$idProducto]);
        if ((int) $ventas['total'] > 0) {
            Respuesta::json(409, ['mensaje' => 'El producto tiene pedidos; inhabilítalo en lugar de borrarlo']);
        }
        BaseDatos::ejecutar('DELETE FROM productos WHERE id_producto = ?', [$idProducto]);
        Respuesta::json(200, ['mensaje' => 'Producto eliminado']);
    }

    /**
     * Valida el cuerpo y devuelve los datos limpios en el orden de las columnas, o responde 400.
     * @param array<string, mixed> $datos Cuerpo de la petición
     * @return array<string, mixed>
     */
    private static function validar(array $datos): array
    {
        $nombre = trim((string) ($datos['nombre_producto'] ?? ''));
        $descripcion = trim((string) ($datos['descripcion'] ?? ''));
        $subcategoria = trim((string) ($datos['subcategoria'] ?? ''));
        $tipo = $datos['tipo'] ?? 'Simple';
        $centavos = Dinero::aCentavos($datos['precio'] ?? null);
        $stock = $datos['stock'] ?? 0;
        $imagen = trim((string) ($datos['imagen'] ?? ''));
        $idCategoria = $datos['id_categoria'] ?? null;

        $error = match (true) {
            mb_strlen($nombre) < 2 || mb_strlen($nombre) > 100 => 'El nombre debe tener entre 2 y 100 caracteres',
            mb_strlen($descripcion) > 255 => 'La descripción tiene máximo 255 caracteres',
            mb_strlen($subcategoria) > 50 => 'La subcategoría tiene máximo 50 caracteres',
            !in_array($tipo, self::TIPOS, true) => 'El tipo debe ser Arepa, Bebida o Simple',
            $centavos === null || $centavos <= 0 => 'El precio debe ser mayor que cero, con máximo 2 decimales',
            !is_int($stock) || $stock < 0 || $stock > 9999 => 'El stock debe ser un entero entre 0 y 9999',
            mb_strlen($imagen) > 255 => 'La ruta de la imagen tiene máximo 255 caracteres',
            !is_int($idCategoria) || !self::existeCategoria($idCategoria) => 'La categoría no existe',
            default => null,
        };
        if ($error !== null) {
            Respuesta::json(400, ['mensaje' => $error]);
        }
        return [
            'nombre' => $nombre,
            'descripcion' => $descripcion ?: null,
            'subcategoria' => $subcategoria ?: null,
            'tipo' => $tipo,
            'precio' => Dinero::aTexto($centavos),
            'stock' => $stock,
            'imagen' => $imagen ?: null,
            'id_categoria' => $idCategoria,
        ];
    }

    private static function existeCategoria(int $id): bool
    {
        return BaseDatos::fila('SELECT id_categoria FROM categorias WHERE id_categoria = ?', [$id]) !== null;
    }

    /**
     * Responde 409 si otro producto ya usa ese nombre.
     */
    private static function exigirNombreLibre(string $nombre, int $idPropio): void
    {
        $otro = BaseDatos::fila(
            'SELECT id_producto FROM productos WHERE nombre_producto = ? AND id_producto <> ?',
            [$nombre, $idPropio]
        );
        if ($otro !== null) {
            Respuesta::json(409, ['mensaje' => 'Ya existe un producto con ese nombre']);
        }
    }

    /**
     * Busca un producto por id, activo o no, o responde 404.
     * @return array<string, mixed>
     */
    private static function buscar(int $id): array
    {
        $fila = BaseDatos::fila(
            'SELECT ' . self::COLUMNAS . ' FROM productos p
             JOIN categorias c ON c.id_categoria = p.id_categoria WHERE p.id_producto = ?',
            [$id]
        );
        if ($fila === null) {
            Respuesta::json(404, ['mensaje' => 'El producto no existe']);
        }
        return $fila;
    }

    /**
     * Deja los tipos de cada campo listos para el JSON. El precio sigue como texto con 2 decimales.
     * @param array<string, mixed> $fila Fila de la base de datos
     * @return array<string, mixed>
     */
    private static function formatear(array $fila): array
    {
        $fila['id_producto'] = (int) $fila['id_producto'];
        $fila['id_categoria'] = (int) $fila['id_categoria'];
        $fila['stock'] = (int) $fila['stock'];
        $fila['activo'] = (bool) $fila['activo'];
        $fila['precio'] = Dinero::aTexto((int) Dinero::aCentavos((string) $fila['precio']));
        return $fila;
    }
}
