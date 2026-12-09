<?php

/**
 * Punto de entrada de la API REST del Menú Digital en PHP.
 * Todas las peticiones llegan aquí; el enrutador las envía al controlador que corresponde.
 * Se arranca con: php -S 127.0.0.1:8088 -t public public/index.php
 */

declare(strict_types=1);

require __DIR__ . '/../src/Entorno.php';
require __DIR__ . '/../src/BaseDatos.php';
require __DIR__ . '/../src/Respuesta.php';
require __DIR__ . '/../src/Token.php';
require __DIR__ . '/../src/Dinero.php';
require __DIR__ . '/../src/Enrutador.php';
require __DIR__ . '/../src/controladores/AuthControlador.php';
require __DIR__ . '/../src/controladores/CategoriaControlador.php';
require __DIR__ . '/../src/controladores/ProductoControlador.php';
require __DIR__ . '/../src/controladores/PedidoControlador.php';
require __DIR__ . '/../src/controladores/ReporteControlador.php';

Entorno::cargar();

// Encabezados comunes: respuestas en JSON y acceso desde otro puerto, como el front-end
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$rutas = new Enrutador('/api/v1');

// Caso de la EV01 y EV02: registro e inicio de sesión
$rutas->agregar('POST', '/auth/registro', [AuthControlador::class, 'registro']);
$rutas->agregar('POST', '/auth/login', [AuthControlador::class, 'login']);
$rutas->agregar('GET', '/auth/perfil', [AuthControlador::class, 'perfil']);

// Servicios del proyecto: catálogo, pedidos y reportes
$rutas->agregar('GET', '/categorias', [CategoriaControlador::class, 'listar']);
$rutas->agregar('GET', '/productos', [ProductoControlador::class, 'listar']);
$rutas->agregar('GET', '/productos/{id}', [ProductoControlador::class, 'obtener']);
$rutas->agregar('POST', '/productos', [ProductoControlador::class, 'crear']);
$rutas->agregar('PUT', '/productos/{id}', [ProductoControlador::class, 'actualizar']);
$rutas->agregar('PATCH', '/productos/{id}/stock', [ProductoControlador::class, 'cambiarStock']);
$rutas->agregar('PATCH', '/productos/{id}/estado', [ProductoControlador::class, 'cambiarEstado']);
$rutas->agregar('DELETE', '/productos/{id}', [ProductoControlador::class, 'eliminar']);
$rutas->agregar('POST', '/pedidos', [PedidoControlador::class, 'crear']);
$rutas->agregar('GET', '/pedidos', [PedidoControlador::class, 'listar']);
$rutas->agregar('GET', '/pedidos/{id}', [PedidoControlador::class, 'obtener']);
$rutas->agregar('PATCH', '/pedidos/{id}/estado', [PedidoControlador::class, 'cambiarEstado']);
$rutas->agregar('GET', '/reportes/ventas', [ReporteControlador::class, 'ventas']);

try {
    $rutas->atender($_SERVER['REQUEST_METHOD'], parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
} catch (Throwable $error) {
    // El detalle queda en la consola del servidor; al cliente solo le llega un mensaje general
    error_log($error->getMessage());
    Respuesta::json(500, ['mensaje' => 'Ocurrió un error en el servidor']);
}
