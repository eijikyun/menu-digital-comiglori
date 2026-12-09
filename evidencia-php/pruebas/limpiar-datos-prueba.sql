-- Borra los datos que dejan las colecciones de Postman de la AA5 en menu_digital_db.
-- Solo toca registros de prueba: clientes con correo @comiglori.test y productos
-- llamados "Arepa prueba ..." o "Producto prueba ...". Ejecutar después de las pruebas.
USE menu_digital_db;

START TRANSACTION;

-- Pedidos hechos por los clientes de prueba o con productos de prueba
CREATE TEMPORARY TABLE pedidos_prueba AS
SELECT DISTINCT p.id_pedido
FROM pedidos p
LEFT JOIN usuarios u ON u.id_usuario = p.id_cliente
LEFT JOIN detalle_pedidos d ON d.id_pedido = p.id_pedido
LEFT JOIN productos pr ON pr.id_producto = d.id_producto
WHERE u.email LIKE '%@comiglori.test'
   OR pr.nombre_producto LIKE 'Arepa prueba %'
   OR pr.nombre_producto LIKE 'Producto prueba %';

DELETE FROM detalle_pedidos WHERE id_pedido IN (SELECT id_pedido FROM pedidos_prueba);
DELETE FROM pedidos WHERE id_pedido IN (SELECT id_pedido FROM pedidos_prueba);

DELETE FROM productos
WHERE nombre_producto LIKE 'Arepa prueba %' OR nombre_producto LIKE 'Producto prueba %';

DELETE FROM usuarios WHERE email LIKE '%@comiglori.test';

DROP TEMPORARY TABLE pedidos_prueba;

COMMIT;
