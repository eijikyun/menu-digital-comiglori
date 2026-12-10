-- Menú Digital de Gestión Comiglori
-- Base de datos menu_digital_db para MySQL 8
-- Autor: Emanuel Alexander Arboleda Giraldo, ADSO ficha 3336061

DROP DATABASE IF EXISTS menu_digital_db;
CREATE DATABASE menu_digital_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE menu_digital_db;

-- Roles: tres del personal y Cliente para quien pide a domicilio o para recoger
CREATE TABLE roles (
    id_rol INT AUTO_INCREMENT NOT NULL,
    nombre_rol VARCHAR(50) NOT NULL,
    descripcion VARCHAR(150),
    creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_roles PRIMARY KEY (id_rol),
    CONSTRAINT uq_roles_nombre UNIQUE (nombre_rol)
) ENGINE=InnoDB;

-- Personal y clientes registrados: cada uno con su propia contraseña
-- password_hash guarda el hash bcrypt, nunca la contraseña
CREATE TABLE usuarios (
    id_usuario INT AUTO_INCREMENT NOT NULL,
    nombres VARCHAR(50) NOT NULL,
    apellidos VARCHAR(50) NOT NULL,
    email VARCHAR(150) NOT NULL,
    password_hash CHAR(60) NOT NULL,
    telefono VARCHAR(20),
    activo BOOLEAN NOT NULL DEFAULT 1,
    id_rol INT NOT NULL,
    fecha_registro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_usuarios PRIMARY KEY (id_usuario),
    CONSTRAINT uq_usuarios_email UNIQUE (email),
    CONSTRAINT fk_usuarios_roles FOREIGN KEY (id_rol)
        REFERENCES roles (id_rol)
        ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE categorias (
    id_categoria INT AUTO_INCREMENT NOT NULL,
    nombre_categoria VARCHAR(50) NOT NULL,
    descripcion VARCHAR(150),
    imagen VARCHAR(255),
    activo BOOLEAN NOT NULL DEFAULT 1,
    creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_categorias PRIMARY KEY (id_categoria),
    CONSTRAINT uq_categorias_nombre UNIQUE (nombre_categoria)
) ENGINE=InnoDB;

-- tipo define las opciones del producto: Arepa con tipo y adicionales, Bebida con tamaño
CREATE TABLE productos (
    id_producto INT AUTO_INCREMENT NOT NULL,
    nombre_producto VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255),
    subcategoria VARCHAR(50),
    tipo ENUM('Arepa', 'Bebida', 'Simple') NOT NULL DEFAULT 'Simple',
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    imagen VARCHAR(255),
    activo BOOLEAN NOT NULL DEFAULT 1,
    id_categoria INT NOT NULL,
    creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_productos PRIMARY KEY (id_producto),
    CONSTRAINT uq_productos_nombre UNIQUE (nombre_producto),
    CONSTRAINT fk_productos_categorias FOREIGN KEY (id_categoria)
        REFERENCES categorias (id_categoria)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT chk_precio_producto CHECK (precio > 0),
    CONSTRAINT chk_stock_producto CHECK (stock >= 0)
) ENGINE=InnoDB;

-- Añadidos que el cliente suma a un producto, por ejemplo +Carne o +Queso
-- El Administrador decide qué añadidos tiene cada producto en producto_anadidos
CREATE TABLE anadidos (
    id_anadido INT AUTO_INCREMENT NOT NULL,
    nombre_anadido VARCHAR(40) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    activo BOOLEAN NOT NULL DEFAULT 1,
    creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_anadidos PRIMARY KEY (id_anadido),
    CONSTRAINT uq_anadidos_nombre UNIQUE (nombre_anadido),
    CONSTRAINT chk_precio_anadido CHECK (precio > 0)
) ENGINE=InnoDB;

CREATE TABLE producto_anadidos (
    id_producto INT NOT NULL,
    id_anadido INT NOT NULL,
    CONSTRAINT pk_producto_anadidos PRIMARY KEY (id_producto, id_anadido),
    CONSTRAINT fk_pa_productos FOREIGN KEY (id_producto)
        REFERENCES productos (id_producto)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_pa_anadidos FOREIGN KEY (id_anadido)
        REFERENCES anadidos (id_anadido)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- Mesas del restaurante: el QR impreso lleva el código de la mesa
-- estado: Libre, Solicitada mientras Ventas decide, Ocupada y Bloqueada si hay abuso
-- codigo_acceso son 4 dígitos para que los acompañantes se unan a una mesa ocupada
-- bloqueada_hasta da una espera después de un rechazo
-- intentos_fallidos y bloqueo_codigo_hasta frenan a quien adivina el código de 4 dígitos
CREATE TABLE mesas (
    id_mesa INT AUTO_INCREMENT NOT NULL,
    numero INT NOT NULL,
    codigo CHAR(12) NOT NULL,
    estado ENUM('Libre', 'Solicitada', 'Ocupada', 'Bloqueada') NOT NULL DEFAULT 'Libre',
    codigo_acceso CHAR(4) NULL,
    bloqueada_hasta DATETIME NULL,
    intentos_fallidos TINYINT NOT NULL DEFAULT 0,
    bloqueo_codigo_hasta DATETIME NULL,
    CONSTRAINT pk_mesas PRIMARY KEY (id_mesa),
    CONSTRAINT uq_mesas_numero UNIQUE (numero),
    CONSTRAINT uq_mesas_codigo UNIQUE (codigo),
    CONSTRAINT chk_numero_mesa CHECK (numero > 0),
    CONSTRAINT chk_codigo_ocupada CHECK (estado <> 'Ocupada' OR codigo_acceso IS NOT NULL)
) ENGINE=InnoDB;

-- Cada vez que alguien se sienta y escanea, se crea una atención
-- token es el permiso temporal del celular; deja de servir al rechazar, vencer o liberar
-- id_usuario es el empleado de ventas que respondió la solicitud
CREATE TABLE atenciones_mesa (
    id_atencion INT AUTO_INCREMENT NOT NULL,
    id_mesa INT NOT NULL,
    token CHAR(32) NOT NULL,
    estado ENUM('Pendiente', 'Aprobada', 'Rechazada', 'Vencida', 'Cerrada') NOT NULL DEFAULT 'Pendiente',
    solicitada_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    respondida_en DATETIME NULL,
    cerrada_en DATETIME NULL,
    id_usuario INT NULL,
    CONSTRAINT pk_atenciones_mesa PRIMARY KEY (id_atencion),
    CONSTRAINT uq_atenciones_token UNIQUE (token),
    CONSTRAINT fk_atenciones_mesas FOREIGN KEY (id_mesa)
        REFERENCES mesas (id_mesa)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT fk_atenciones_usuarios FOREIGN KEY (id_usuario)
        REFERENCES usuarios (id_usuario)
        ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- Pedidos de mesa con id_atencion, o de cliente registrado con id_cliente
-- id_usuario es el empleado de ventas que aceptó o rechazó el pedido
-- total es la suma del detalle más el costo de envío, guardado tal como se cobró
-- Las llaves de atención y cliente usan RESTRICT porque MySQL no deja combinar CHECK con CASCADE
CREATE TABLE pedidos (
    id_pedido INT AUTO_INCREMENT NOT NULL,
    fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    tipo_pedido ENUM('Mesa', 'Domicilio', 'Recoger') NOT NULL,
    id_atencion INT NULL,
    id_cliente INT NULL,
    nombre_cliente VARCHAR(100) NOT NULL,
    telefono_cliente VARCHAR(20),
    direccion_entrega VARCHAR(200),
    estado ENUM('Pendiente', 'En preparacion', 'Listo', 'Entregado', 'Rechazado') NOT NULL DEFAULT 'Pendiente',
    costo_envio DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    total DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    id_usuario INT NULL,
    CONSTRAINT pk_pedidos PRIMARY KEY (id_pedido),
    CONSTRAINT fk_pedidos_atenciones FOREIGN KEY (id_atencion)
        REFERENCES atenciones_mesa (id_atencion)
        ON DELETE RESTRICT ON UPDATE RESTRICT,
    CONSTRAINT fk_pedidos_clientes FOREIGN KEY (id_cliente)
        REFERENCES usuarios (id_usuario)
        ON DELETE RESTRICT ON UPDATE RESTRICT,
    CONSTRAINT fk_pedidos_usuarios FOREIGN KEY (id_usuario)
        REFERENCES usuarios (id_usuario)
        ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT chk_pedido_mesa CHECK (tipo_pedido <> 'Mesa' OR id_atencion IS NOT NULL),
    CONSTRAINT chk_pedido_cliente CHECK (tipo_pedido = 'Mesa' OR id_cliente IS NOT NULL),
    CONSTRAINT chk_direccion_domicilio CHECK (tipo_pedido <> 'Domicilio' OR direccion_entrega IS NOT NULL),
    CONSTRAINT chk_envio_pedido CHECK (costo_envio >= 0),
    CONSTRAINT chk_total_pedido CHECK (total >= 0)
) ENGINE=InnoDB;

-- Cada línea del carrito es una fila, aunque se repita el producto con otras opciones
-- precio_unitario ya incluye el tipo, el tamaño y los adicionales elegidos
CREATE TABLE detalle_pedidos (
    id_detalle INT AUTO_INCREMENT NOT NULL,
    id_pedido INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL DEFAULT 1,
    precio_unitario DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    opciones VARCHAR(150),
    nota VARCHAR(150),
    CONSTRAINT pk_detalle_pedidos PRIMARY KEY (id_detalle),
    CONSTRAINT fk_detalle_pedidos FOREIGN KEY (id_pedido)
        REFERENCES pedidos (id_pedido)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_detalle_productos FOREIGN KEY (id_producto)
        REFERENCES productos (id_producto)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT chk_cantidad_detalle CHECK (cantidad > 0),
    CONSTRAINT chk_precio_detalle CHECK (precio_unitario > 0),
    CONSTRAINT chk_subtotal_detalle CHECK (subtotal = cantidad * precio_unitario)
) ENGINE=InnoDB;

-- El comprobante nace cuando Ventas confirma el pago, antes de enviar el pedido a cocina
-- valor_recibido y cambio solo se guardan cuando el pago es en efectivo
CREATE TABLE comprobantes (
    id_comprobante INT AUTO_INCREMENT NOT NULL,
    numero_comprobante VARCHAR(50) NOT NULL,
    fecha_emision DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    metodo_pago ENUM('Efectivo', 'Tarjeta', 'Transferencia', 'Nequi') NOT NULL,
    monto_total DECIMAL(10,2) NOT NULL,
    valor_recibido DECIMAL(10,2) NULL,
    cambio DECIMAL(10,2) NULL,
    id_pedido INT NOT NULL,
    CONSTRAINT pk_comprobantes PRIMARY KEY (id_comprobante),
    CONSTRAINT uq_comprobante_numero UNIQUE (numero_comprobante),
    CONSTRAINT uq_comprobante_pedido UNIQUE (id_pedido),
    CONSTRAINT fk_comprobantes_pedidos FOREIGN KEY (id_pedido)
        REFERENCES pedidos (id_pedido)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT chk_monto_comprobante CHECK (monto_total > 0),
    CONSTRAINT chk_recibido_comprobante CHECK (valor_recibido IS NULL OR valor_recibido >= monto_total),
    CONSTRAINT chk_cambio_comprobante CHECK (cambio IS NULL OR cambio = valor_recibido - monto_total)
) ENGINE=InnoDB;

CREATE TABLE reporte_ventas (
    id_reporte INT AUTO_INCREMENT NOT NULL,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL,
    total_generado DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    cantidad_pedidos INT NOT NULL DEFAULT 0,
    fecha_generacion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    id_usuario INT NOT NULL,
    CONSTRAINT pk_reporte_ventas PRIMARY KEY (id_reporte),
    CONSTRAINT fk_reporte_usuarios FOREIGN KEY (id_usuario)
        REFERENCES usuarios (id_usuario)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT chk_total_reporte CHECK (total_generado >= 0),
    CONSTRAINT chk_pedidos_reporte CHECK (cantidad_pedidos >= 0),
    CONSTRAINT chk_rango_fechas_reporte CHECK (fecha_fin >= fecha_inicio)
) ENGINE=InnoDB;

-- Datos iniciales

INSERT INTO roles (nombre_rol, descripcion) VALUES
('Administrador', 'Reportes, inventario, roles y acceso a todas las áreas'),
('Ventas', 'Abre y libera las mesas, acepta o rechaza los pedidos y registra el pago'),
('Cocina', 'Prepara los pedidos aceptados y los marca como listos'),
('Cliente', 'Pide a domicilio o para recoger con su cuenta');

-- Las contraseñas de prueba se entregan aparte, aquí solo va su hash
INSERT INTO usuarios (nombres, apellidos, email, password_hash, telefono, id_rol) VALUES
('Gloria', 'Ramírez', 'admin@comiglori.com', '$2b$10$MQQay5B4NDGOp.BFVVova.lEcVCKm9LPamgV7Bbmsbj8l9f.SIvJa', '3104567890', 1),
('Diana', 'Morales', 'ventas@comiglori.com', '$2b$10$CQ5NjvgbipeFT0BA8ug1OOBVy1TIvqC5S7w0gfESaCVAHX2EoYpsi', '3157891234', 2),
('Juan', 'Cárdenas', 'cocina@comiglori.com', '$2b$10$rKPgg1DwE0MUtkSiEknJ.e4HyGUotXnoyXsmWEN3g/vsG6g8jSYs2', '3201234567', 3),
('Andrés', 'López', 'ventas2@comiglori.com', '$2b$10$cSNL4A/6YFzayimJ938b6OzB5d7OYOzcc3fj5MiHOzgCW5iB7rZs.', '3129876543', 2),
('Laura', 'Valencia', 'cliente@comiglori.com', '$2b$10$rjKxyvbam6XWcu91wioXE.suLZzt0gOV0dlft0SCFfSCWaExqZjte', '3006543210', 4);

-- códigos de ejemplo; npm run crear-bd los cambia por códigos aleatorios
INSERT INTO mesas (numero, codigo) VALUES
(1, '995da215c215'),
(2, 'f1aebcbba0df'),
(3, '028b49941132'),
(4, '241ccc973348'),
(5, 'bac2a7bd816a'),
(6, '49cb65c412be'),
(7, 'c484963c6e0e'),
(8, '970ebdc99abb');

INSERT INTO categorias (nombre_categoria, descripcion, imagen) VALUES
('Arepas', 'Arepas rellenas y sin relleno', './assets/productos/cat-arepas.jpg'),
('Bebidas', 'Bebidas frías y calientes', './assets/productos/cat-bebidas.jpg'),
('Fritos', 'Empanadas y fritos', './assets/productos/cat-fritos.jpg');

INSERT INTO productos (nombre_producto, descripcion, subcategoria, tipo, precio, stock, imagen, id_categoria) VALUES
('Arepa con carne', 'Arepa de maíz asada rellena de carne desmechada, queso costeño y salsa de la casa.', 'Rellenas', 'Arepa', 5000.00, 3, './assets/productos/arepa-carne.jpg', 1),
('Arepa con queso', 'Arepa asada rellena de queso mozzarella derretido y mantequilla.', 'Rellenas', 'Arepa', 3000.00, 18, './assets/productos/arepa-queso.jpg', 1),
('Arepa con pollo', 'Arepa rellena de pollo desmechado en salsa criolla con ensalada fresca.', 'Rellenas', 'Arepa', 5000.00, 12, './assets/productos/arepa-pollo.jpg', 1),
('Arepa trifásica', 'Arepa con carne, pollo y queso para los de buen apetito.', 'Rellenas', 'Arepa', 6000.00, 9, './assets/productos/arepa-pollo.jpg', 1),
('Simple', 'Tradicional arepa de maíz blanco asada al punto.', 'Sin relleno', 'Simple', 500.00, 40, './assets/productos/arepa-simple.jpg', 1),
('Aliñada', 'Arepa asada con aliños tradicionales y queso campesino.', 'Sin relleno', 'Simple', 1300.00, 24, './assets/productos/arepa-alinada.jpg', 1),
('Jugo Hit', 'Jugo Hit personal bien frío.', 'Frías', 'Simple', 1000.00, 30, './assets/productos/jugo-hit.jpg', 2),
('Jugo natural', 'Jugo de fruta natural preparado al momento.', 'Frías', 'Bebida', 3000.00, 15, './assets/productos/jugo-natural.jpg', 2),
('Café negro', 'Café 100% colombiano recién colado.', 'Calientes', 'Bebida', 700.00, 60, './assets/productos/cafe-negro.jpg', 2),
('Café con leche', 'Café colombiano con leche espumada.', 'Calientes', 'Bebida', 1000.00, 45, './assets/productos/cafe-leche.jpg', 2),
('Chocolate', 'Chocolate caliente espumoso preparado con leche.', 'Calientes', 'Bebida', 1700.00, 35, './assets/productos/chocolate.jpg', 2),
('Empanada criolla', 'Empanada frita rellena de carne, papa criolla y guiso.', 'Empanadas', 'Simple', 2500.00, 20, './assets/productos/empanada.jpg', 3),
('Empanada de pollo', 'Empanada dorada rellena de pollo y finas hierbas.', 'Empanadas', 'Simple', 2500.00, 20, './assets/productos/empanada.jpg', 3);

INSERT INTO anadidos (nombre_anadido, precio) VALUES
('Carne', 1000.00),
('Queso', 500.00);

-- Las arepas rellenas llevan los dos añadidos
INSERT INTO producto_anadidos (id_producto, id_anadido)
SELECT p.id_producto, a.id_anadido FROM productos p CROSS JOIN anadidos a WHERE p.tipo = 'Arepa';

-- Una atención ya cerrada de la mesa 3 para el pedido de prueba en mesa
INSERT INTO atenciones_mesa (id_mesa, token, estado, solicitada_en, respondida_en, cerrada_en, id_usuario) VALUES
(3, '5f2b8c1e9a7d4b3c6e0f1a2b3c4d5e6f', 'Cerrada', '2026-11-26 12:35:00', '2026-11-26 12:36:00', '2026-11-26 13:20:00', 2);

-- Pedidos de prueba: total = suma del detalle + costo de envío
INSERT INTO pedidos (fecha, tipo_pedido, id_atencion, id_cliente, nombre_cliente, telefono_cliente, direccion_entrega, estado, costo_envio, total, id_usuario) VALUES
('2026-11-26 12:10:00', 'Domicilio', NULL, 5, 'Laura Valencia', '3006543210', 'Calle 10 # 43-25', 'Entregado', 2000.00, 14000.00, 2),
('2026-11-26 12:40:00', 'Mesa', 1, NULL, 'Mateo Jaramillo', NULL, NULL, 'Listo', 0.00, 8700.00, 2),
('2026-11-26 13:05:00', 'Recoger', NULL, 5, 'Laura Valencia', '3006543210', NULL, 'Pendiente', 0.00, 6500.00, NULL);

INSERT INTO detalle_pedidos (id_pedido, id_producto, cantidad, precio_unitario, subtotal, opciones, nota) VALUES
(1, 1, 1, 5500.00, 5500.00, 'Aliñada, +Queso', NULL),
(1, 12, 2, 2500.00, 5000.00, NULL, NULL),
(1, 10, 1, 1500.00, 1500.00, 'Grande', 'Sin azúcar'),
(2, 2, 2, 3000.00, 6000.00, 'Aliñada', NULL),
(2, 8, 1, 2700.00, 2700.00, 'Pequeño', NULL),
(3, 4, 1, 6500.00, 6500.00, 'Aliñada, +Queso', 'Bien asada');

INSERT INTO comprobantes (numero_comprobante, fecha_emision, metodo_pago, monto_total, valor_recibido, cambio, id_pedido) VALUES
('FAC-2026-000001', '2026-11-26 12:15:00', 'Nequi', 14000.00, NULL, NULL, 1),
('FAC-2026-000002', '2026-11-26 12:45:00', 'Efectivo', 8700.00, 10000.00, 1300.00, 2);

INSERT INTO reporte_ventas (fecha_inicio, fecha_fin, total_generado, cantidad_pedidos, id_usuario) VALUES
('2026-11-26', '2026-11-26', 22700.00, 2, 1);

-- Verificación: el total de cada pedido debe ser la suma del detalle más el envío
SELECT p.id_pedido, p.total, SUM(d.subtotal) + p.costo_envio AS detalle_mas_envio,
       IF(p.total = SUM(d.subtotal) + p.costo_envio, 'OK', 'NO CUADRA') AS revision
FROM pedidos p
JOIN detalle_pedidos d ON d.id_pedido = p.id_pedido
GROUP BY p.id_pedido, p.total, p.costo_envio;
