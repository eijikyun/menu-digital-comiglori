<?php

declare(strict_types=1);

/**
 * Pedidos a domicilio y para recoger. El cliente los crea con su cuenta; Ventas y Cocina los atienden.
 * El precio siempre se calcula aquí, con los precios de la base de datos, nunca con el que envía el cliente.
 */
final class PedidoControlador
{
    // Reglas de precio en centavos, iguales a las del proyecto en Node
    private const TIPOS_AREPA = ['Aliñada' => 0, 'Simple' => -20000];
    private const ADICIONALES = ['carne' => [100000, '+Carne'], 'queso' => [50000, '+Queso']];
    private const TAMANOS = ['Pequeño' => -30000, 'Mediano' => 0, 'Grande' => 50000];
    private const COSTO_ENVIO = 200000;
    private const MAX_PENDIENTES = 3;

    // Cambios de estado permitidos y los roles que pueden hacer cada uno
    private const ACCIONES = [
        'aceptar' => ['Pendiente', 'En preparacion', ['Ventas', 'Administrador']],
        'rechazar' => ['Pendiente', 'Rechazado', ['Ventas', 'Administrador']],
        'listo' => ['En preparacion', 'Listo', ['Cocina', 'Administrador']],
        'entregar' => ['Listo', 'Entregado', ['Ventas', 'Administrador']],
    ];

    /**
     * POST /pedidos. Crea el pedido del cliente con sus líneas en una sola transacción.
     */
    public static function crear(): void
    {
        $sesion = Token::exigir('Cliente');
        $datos = Respuesta::cuerpo();
        [$tipo, $direccion] = self::validarEntrega($datos);
        $lineas = self::calcularLineas($datos['lineas'] ?? null);

        $pendientes = BaseDatos::fila(
            "SELECT COUNT(*) AS total FROM pedidos WHERE id_cliente = ? AND estado = 'Pendiente'",
            [$sesion['id']]
        );
        if ((int) $pendientes['total'] >= self::MAX_PENDIENTES) {
            Respuesta::json(429, ['mensaje' => 'Ya tienes 3 pedidos pendientes; espera a que los atiendan']);
        }

        $envio = $tipo === 'Domicilio' ? self::COSTO_ENVIO : 0;
        $total = $envio + array_sum(array_column($lineas, 'subtotal'));
        $cliente = BaseDatos::fila(
            'SELECT nombres, apellidos, telefono FROM usuarios WHERE id_usuario = ?',
            [$sesion['id']]
        );

        $conexion = BaseDatos::conexion();
        $conexion->beginTransaction();
        try {
            BaseDatos::ejecutar(
                'INSERT INTO pedidos (tipo_pedido, id_cliente, nombre_cliente, telefono_cliente, direccion_entrega,
                 costo_envio, total) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [$tipo, $sesion['id'], $cliente['nombres'] . ' ' . $cliente['apellidos'], $cliente['telefono'],
                    $direccion, Dinero::aTexto($envio), Dinero::aTexto($total)]
            );
            $idPedido = (int) $conexion->lastInsertId();
            foreach ($lineas as $linea) {
                BaseDatos::ejecutar(
                    'INSERT INTO detalle_pedidos (id_pedido, id_producto, cantidad, precio_unitario, subtotal, opciones,
                     nota) VALUES (?, ?, ?, ?, ?, ?, ?)',
                    [$idPedido, $linea['id_producto'], $linea['cantidad'], Dinero::aTexto($linea['precio']),
                        Dinero::aTexto($linea['subtotal']), $linea['opciones'], $linea['nota']]
                );
            }
            $conexion->commit();
        } catch (Throwable $error) {
            $conexion->rollBack();
            throw $error;
        }
        Respuesta::json(201, ['mensaje' => 'Pedido recibido', 'pedido' => self::buscar($idPedido)]);
    }

    /**
     * GET /pedidos?estado=Pendiente,Listo. Lista pedidos por estado para el personal.
     */
    public static function listar(): void
    {
        Token::exigir('Ventas', 'Cocina', 'Administrador');
        $validos = ['Pendiente', 'En preparacion', 'Listo', 'Entregado', 'Rechazado'];
        $estados = array_filter(array_map('trim', explode(',', (string) ($_GET['estado'] ?? 'Pendiente'))));
        if (!$estados || array_diff($estados, $validos)) {
            Respuesta::json(400, ['mensaje' => 'Estado no válido. Usa: ' . implode(', ', $validos)]);
        }
        $marcas = implode(',', array_fill(0, count($estados), '?'));
        $ids = BaseDatos::filas(
            "SELECT id_pedido FROM pedidos WHERE estado IN ($marcas) ORDER BY fecha DESC LIMIT 100",
            array_values($estados)
        );
        $pedidos = array_map(fn ($fila) => self::buscar((int) $fila['id_pedido']), $ids);
        Respuesta::json(200, ['pedidos' => $pedidos]);
    }

    /**
     * GET /pedidos/{id}. El cliente ve solo sus pedidos; el personal ve cualquiera.
     */
    public static function obtener(string $id): void
    {
        $sesion = Token::exigir();
        $pedido = self::buscar(Respuesta::id($id));
        if ($sesion['rol'] === 'Cliente' && $pedido['id_cliente'] !== $sesion['id']) {
            Respuesta::json(403, ['mensaje' => 'Ese pedido no es tuyo']);
        }
        Respuesta::json(200, ['pedido' => $pedido]);
    }

    /**
     * PATCH /pedidos/{id}/estado. Cuerpo: {"accion": "aceptar"}. Al aceptar se descuenta el stock.
     */
    public static function cambiarEstado(string $id): void
    {
        $sesion = Token::exigir('Ventas', 'Cocina', 'Administrador');
        $idPedido = Respuesta::id($id);
        $accion = Respuesta::cuerpo()['accion'] ?? null;
        if (!is_string($accion) || !isset(self::ACCIONES[$accion])) {
            Respuesta::json(400, ['mensaje' => 'La acción debe ser aceptar, rechazar, listo o entregar']);
        }
        [$desde, $hacia, $roles] = self::ACCIONES[$accion];
        if (!in_array($sesion['rol'], $roles, true)) {
            Respuesta::json(403, ['mensaje' => 'Tu rol no puede ' . $accion . ' pedidos']);
        }
        self::buscar($idPedido);

        $conexion = BaseDatos::conexion();
        $conexion->beginTransaction();
        try {
            // La condición del estado actual evita que dos empleados cambien el mismo pedido a la vez
            $cambiados = BaseDatos::ejecutar(
                'UPDATE pedidos SET estado = ?, id_usuario = COALESCE(id_usuario, ?)
                 WHERE id_pedido = ? AND estado = ?',
                [$hacia, $sesion['id'], $idPedido, $desde]
            );
            if ($cambiados === 0) {
                $conexion->rollBack();
                Respuesta::json(409, ['mensaje' => 'El pedido no está en estado ' . $desde]);
            }
            if ($hacia === 'En preparacion') {
                self::descontarStock($idPedido);
            }
            $conexion->commit();
        } catch (PDOException $error) {
            $conexion->rollBack();
            // El CHECK stock >= 0 de la tabla productos impide vender lo que no hay
            if (str_contains($error->getMessage(), 'chk_stock_producto')) {
                Respuesta::json(409, ['mensaje' => 'No hay stock suficiente para aceptar el pedido']);
            }
            throw $error;
        }
        Respuesta::json(200, ['mensaje' => 'Pedido en estado ' . $hacia, 'pedido' => self::buscar($idPedido)]);
    }

    private static function descontarStock(int $idPedido): void
    {
        BaseDatos::ejecutar(
            'UPDATE productos pr
             JOIN (SELECT id_producto, SUM(cantidad) AS cantidad FROM detalle_pedidos
                   WHERE id_pedido = ? GROUP BY id_producto) d ON d.id_producto = pr.id_producto
             SET pr.stock = pr.stock - d.cantidad',
            [$idPedido]
        );
    }

    /**
     * Valida el tipo de entrega y la dirección. Devuelve [tipo, dirección] o responde 400.
     * @param array<string, mixed> $datos Cuerpo de la petición
     * @return array{0: string, 1: ?string}
     */
    private static function validarEntrega(array $datos): array
    {
        $tipo = $datos['tipo_pedido'] ?? null;
        if (!in_array($tipo, ['Domicilio', 'Recoger'], true)) {
            Respuesta::json(400, ['mensaje' => 'El tipo de pedido debe ser Domicilio o Recoger']);
        }
        $direccion = trim((string) ($datos['direccion_entrega'] ?? ''));
        if ($tipo === 'Domicilio' && (mb_strlen($direccion) < 5 || mb_strlen($direccion) > 200)) {
            Respuesta::json(400, ['mensaje' => 'Escribe la dirección de entrega, entre 5 y 200 caracteres']);
        }
        return [$tipo, $tipo === 'Domicilio' ? $direccion : null];
    }

    /**
     * Valida cada línea y calcula su precio con los datos del producto. Responde 400 o 409 si algo falla.
     * @param mixed $lineas Lista recibida en el cuerpo
     * @return array<int, array<string, mixed>>
     */
    private static function calcularLineas(mixed $lineas): array
    {
        if (!is_array($lineas) || !array_is_list($lineas) || count($lineas) < 1 || count($lineas) > 20) {
            Respuesta::json(400, ['mensaje' => 'El pedido debe tener entre 1 y 20 productos']);
        }
        $calculadas = [];
        foreach ($lineas as $linea) {
            $cantidad = is_array($linea) ? ($linea['cantidad'] ?? null) : null;
            if (!is_int($cantidad) || $cantidad < 1 || $cantidad > 20) {
                Respuesta::json(400, ['mensaje' => 'Cada cantidad debe ser un entero entre 1 y 20']);
            }
            $nota = trim((string) ($linea['nota'] ?? ''));
            if (mb_strlen($nota) > 150) {
                Respuesta::json(400, ['mensaje' => 'La nota para cocina tiene máximo 150 caracteres']);
            }
            $producto = self::productoDisponible($linea['id_producto'] ?? null, $cantidad);
            [$precio, $opciones] = self::precioConOpciones($producto, $linea['opciones'] ?? []);
            $calculadas[] = [
                'id_producto' => (int) $producto['id_producto'],
                'cantidad' => $cantidad,
                'precio' => $precio,
                'subtotal' => $precio * $cantidad,
                'opciones' => $opciones,
                'nota' => $nota ?: null,
            ];
        }
        return $calculadas;
    }

    /**
     * Busca el producto activo y revisa que alcance el stock. Responde 400 o 409 si no.
     * @return array<string, mixed>
     */
    private static function productoDisponible(mixed $id, int $cantidad): array
    {
        $producto = is_int($id) ? BaseDatos::fila(
            'SELECT id_producto, nombre_producto, precio, stock, tipo FROM productos
             WHERE id_producto = ? AND activo = 1',
            [$id]
        ) : null;
        if ($producto === null) {
            Respuesta::json(400, ['mensaje' => 'Uno de los productos no existe o no está disponible']);
        }
        if ((int) $producto['stock'] < $cantidad) {
            Respuesta::json(409, ['mensaje' => 'No hay unidades suficientes de ' . $producto['nombre_producto']]);
        }
        return $producto;
    }

    /**
     * Aplica las opciones de arepa o bebida. Devuelve [precio en centavos, opciones en texto].
     * @param array<string, mixed> $producto Fila del producto
     * @return array{0: int, 1: ?string}
     */
    private static function precioConOpciones(array $producto, mixed $opciones): array
    {
        $opciones = is_array($opciones) ? $opciones : [];
        $precio = (int) Dinero::aCentavos((string) $producto['precio']);
        $etiquetas = [];
        if ($producto['tipo'] === 'Arepa') {
            $tipo = array_key_exists($opciones['tipo'] ?? '', self::TIPOS_AREPA) ? $opciones['tipo'] : 'Aliñada';
            $precio += self::TIPOS_AREPA[$tipo];
            $etiquetas[] = $tipo;
            $adicionales = is_array($opciones['adicionales'] ?? null) ? $opciones['adicionales'] : [];
            foreach (array_unique(array_filter($adicionales, 'is_string')) as $clave) {
                if (isset(self::ADICIONALES[$clave])) {
                    $precio += self::ADICIONALES[$clave][0];
                    $etiquetas[] = self::ADICIONALES[$clave][1];
                }
            }
        } elseif ($producto['tipo'] === 'Bebida') {
            $tamano = array_key_exists($opciones['tamano'] ?? '', self::TAMANOS) ? $opciones['tamano'] : 'Mediano';
            $precio += self::TAMANOS[$tamano];
            $etiquetas[] = $tamano;
        }
        return [$precio, $etiquetas ? implode(', ', $etiquetas) : null];
    }

    /**
     * Devuelve el pedido con sus líneas, o responde 404.
     * @return array<string, mixed>
     */
    private static function buscar(int $id): array
    {
        $pedido = BaseDatos::fila(
            'SELECT id_pedido, fecha, tipo_pedido, id_cliente, nombre_cliente, telefono_cliente, direccion_entrega,
             estado, costo_envio, total FROM pedidos WHERE id_pedido = ?',
            [$id]
        );
        if ($pedido === null) {
            Respuesta::json(404, ['mensaje' => 'El pedido no existe']);
        }
        $pedido['id_pedido'] = (int) $pedido['id_pedido'];
        $pedido['id_cliente'] = $pedido['id_cliente'] === null ? null : (int) $pedido['id_cliente'];
        $pedido['lineas'] = BaseDatos::filas(
            'SELECT d.id_producto, p.nombre_producto, d.cantidad, d.precio_unitario, d.subtotal, d.opciones, d.nota
             FROM detalle_pedidos d JOIN productos p ON p.id_producto = d.id_producto WHERE d.id_pedido = ?',
            [$id]
        );
        return $pedido;
    }
}
