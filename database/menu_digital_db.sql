-- Menú Digital de Gestión Comiglori
-- Base de datos menu_digital_db para MySQL 8
-- Autor: Emanuel Alexander Arboleda Giraldo, ADSO ficha 3336061

DROP DATABASE IF EXISTS menu_digital_db;
CREATE DATABASE menu_digital_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE menu_digital_db;

-- Roles del personal: cada perfil de la aplicación es un rol
CREATE TABLE roles (
    id_rol INT AUTO_INCREMENT NOT NULL,
    nombre_rol VARCHAR(50) NOT NULL,
    descripcion VARCHAR(150),
    creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_roles PRIMARY KEY (id_rol),
    CONSTRAINT uq_roles_nombre UNIQUE (nombre_rol)
) ENGINE=InnoDB;

-- Personal del restaurante: un usuario por persona con su propia contraseña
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

CREATE TABLE productos (
    id_producto INT AUTO_INCREMENT NOT NULL,
    nombre_producto VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255),
    subcategoria VARCHAR(50),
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

-- El cliente pide sin cuenta: el pedido guarda su nombre y su teléfono
-- id_usuario es el empleado de ventas que aceptó o rechazó el pedido
-- total guarda el valor cobrado en ese momento aunque luego cambien los precios
CREATE TABLE pedidos (
    id_pedido INT AUTO_INCREMENT NOT NULL,
    fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    nombre_cliente VARCHAR(100) NOT NULL,
    telefono_cliente VARCHAR(20),
    tipo_pedido ENUM('Domicilio', 'Recoger') NOT NULL DEFAULT 'Recoger',
    direccion_entrega VARCHAR(200),
    estado ENUM('Pendiente', 'En preparacion', 'Listo', 'Entregado', 'Rechazado') NOT NULL DEFAULT 'Pendiente',
    total DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    id_usuario INT NULL,
    CONSTRAINT pk_pedidos PRIMARY KEY (id_pedido),
    CONSTRAINT fk_pedidos_usuarios FOREIGN KEY (id_usuario)
        REFERENCES usuarios (id_usuario)
        ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT chk_total_pedido CHECK (total >= 0),
    CONSTRAINT chk_direccion_domicilio CHECK (tipo_pedido = 'Recoger' OR direccion_entrega IS NOT NULL)
) ENGINE=InnoDB;

-- precio_unitario ya incluye el tamaño y los adicionales elegidos
CREATE TABLE detalle_pedidos (
    id_pedido INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL DEFAULT 1,
    precio_unitario DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    opciones VARCHAR(150),
    nota VARCHAR(150),
    CONSTRAINT pk_detalle_pedidos PRIMARY KEY (id_pedido, id_producto),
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

CREATE TABLE comprobantes (
    id_comprobante INT AUTO_INCREMENT NOT NULL,
    numero_comprobante VARCHAR(50) NOT NULL,
    fecha_emision DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    metodo_pago ENUM('Efectivo', 'Transferencia', 'Nequi') NOT NULL,
    monto_total DECIMAL(10,2) NOT NULL,
    id_pedido INT NOT NULL,
    CONSTRAINT pk_comprobantes PRIMARY KEY (id_comprobante),
    CONSTRAINT uq_comprobante_numero UNIQUE (numero_comprobante),
    CONSTRAINT uq_comprobante_pedido UNIQUE (id_pedido),
    CONSTRAINT fk_comprobantes_pedidos FOREIGN KEY (id_pedido)
        REFERENCES pedidos (id_pedido)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT chk_monto_comprobante CHECK (monto_total > 0)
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
('Ventas', 'Acepta o rechaza los pedidos y registra el pago'),
('Cocina', 'Prepara los pedidos aceptados y los marca como listos');

-- Las contraseñas de prueba se entregan aparte, aquí solo va su hash
INSERT INTO usuarios (nombres, apellidos, email, password_hash, telefono, id_rol) VALUES
('Gloria', 'Ramírez', 'admin@comiglori.com', '$2b$10$MQQay5B4NDGOp.BFVVova.lEcVCKm9LPamgV7Bbmsbj8l9f.SIvJa', '3104567890', 1),
('Diana', 'Morales', 'ventas@comiglori.com', '$2b$10$CQ5NjvgbipeFT0BA8ug1OOBVy1TIvqC5S7w0gfESaCVAHX2EoYpsi', '3157891234', 2),
('Juan', 'Cárdenas', 'cocina@comiglori.com', '$2b$10$rKPgg1DwE0MUtkSiEknJ.e4HyGUotXnoyXsmWEN3g/vsG6g8jSYs2', '3201234567', 3),
('Andrés', 'López', 'ventas2@comiglori.com', '$2b$10$cSNL4A/6YFzayimJ938b6OzB5d7OYOzcc3fj5MiHOzgCW5iB7rZs.', '3129876543', 2);

INSERT INTO categorias (nombre_categoria, descripcion, imagen) VALUES
('Arepas', 'Arepas rellenas y sin relleno', './assets/productos/cat-arepas.jpg'),
('Bebidas', 'Bebidas frías y calientes', './assets/productos/cat-bebidas.jpg'),
('Fritos', 'Empanadas y fritos', './assets/productos/cat-fritos.jpg');

INSERT INTO productos (nombre_producto, descripcion, subcategoria, precio, stock, imagen, id_categoria) VALUES
('Arepa con carne', 'Arepa de maíz asada rellena de carne desmechada, queso costeño y salsa de la casa.', 'Rellenas', 5000.00, 3, './assets/productos/arepa-carne.jpg', 1),
('Arepa con queso', 'Arepa asada rellena de queso mozzarella derretido y mantequilla.', 'Rellenas', 3000.00, 18, './assets/productos/arepa-queso.jpg', 1),
('Arepa con pollo', 'Arepa rellena de pollo desmechado en salsa criolla con ensalada fresca.', 'Rellenas', 5000.00, 12, './assets/productos/arepa-pollo.jpg', 1),
('Arepa trifásica', 'Arepa con carne, pollo y queso para los de buen apetito.', 'Rellenas', 6000.00, 9, './assets/productos/arepa-pollo.jpg', 1),
('Simple', 'Tradicional arepa de maíz blanco asada al punto.', 'Sin relleno', 500.00, 40, './assets/productos/arepa-simple.jpg', 1),
('Aliñada', 'Arepa asada con aliños tradicionales y queso campesino.', 'Sin relleno', 1300.00, 24, './assets/productos/arepa-alinada.jpg', 1),
('Jugo Hit', 'Jugo Hit personal bien frío.', 'Frías', 1000.00, 30, './assets/productos/jugo-hit.jpg', 2),
('Jugo natural', 'Jugo de fruta natural preparado al momento.', 'Frías', 3000.00, 15, './assets/productos/jugo-natural.jpg', 2),
('Café negro', 'Café 100% colombiano recién colado.', 'Calientes', 700.00, 60, './assets/productos/cafe-negro.jpg', 2),
('Café con leche', 'Café colombiano con leche espumada.', 'Calientes', 1000.00, 45, './assets/productos/cafe-leche.jpg', 2),
('Chocolate', 'Chocolate caliente espumoso preparado con leche.', 'Calientes', 1700.00, 35, './assets/productos/chocolate.jpg', 2),
('Empanada criolla', 'Empanada frita rellena de carne, papa criolla y guiso.', 'Empanadas', 2500.00, 20, './assets/img_empanada.jpg', 3),
('Empanada de pollo', 'Empanada dorada rellena de pollo y finas hierbas.', 'Empanadas', 2500.00, 20, './assets/img_empanada.jpg', 3);

-- Pedidos de prueba: el total de cada pedido es la suma de su detalle
INSERT INTO pedidos (fecha, nombre_cliente, telefono_cliente, tipo_pedido, direccion_entrega, estado, total, id_usuario) VALUES
('2026-11-26 12:10:00', 'Laura Valencia', '3006543210', 'Domicilio', 'Calle 10 # 43-25', 'Entregado', 12000.00, 2),
('2026-11-26 12:40:00', 'Mateo Jaramillo', '3183219876', 'Recoger', NULL, 'Listo', 8700.00, 2),
('2026-11-26 13:05:00', 'Valentina Quintero', '3014569871', 'Domicilio', 'Carrera 7 # 12-40', 'Pendiente', 6500.00, NULL);

INSERT INTO detalle_pedidos (id_pedido, id_producto, cantidad, precio_unitario, subtotal, opciones, nota) VALUES
(1, 1, 1, 5500.00, 5500.00, 'Aliñada, +Queso', NULL),
(1, 12, 2, 2500.00, 5000.00, NULL, NULL),
(1, 10, 1, 1500.00, 1500.00, 'Grande', 'Sin azúcar'),
(2, 2, 2, 3000.00, 6000.00, 'Aliñada', NULL),
(2, 8, 1, 2700.00, 2700.00, 'Pequeño', NULL),
(3, 4, 1, 6500.00, 6500.00, 'Aliñada, +Queso', 'Bien asada');

INSERT INTO comprobantes (numero_comprobante, fecha_emision, metodo_pago, monto_total, id_pedido) VALUES
('FAC-2026-000001', '2026-11-26 12:15:00', 'Nequi', 12000.00, 1),
('FAC-2026-000002', '2026-11-26 12:45:00', 'Efectivo', 8700.00, 2);

INSERT INTO reporte_ventas (fecha_inicio, fecha_fin, total_generado, cantidad_pedidos, id_usuario) VALUES
('2026-11-26', '2026-11-26', 20700.00, 2, 1);

-- Verificación: los totales de los pedidos deben coincidir con la suma del detalle
SELECT p.id_pedido, p.total, SUM(d.subtotal) AS suma_detalle,
       IF(p.total = SUM(d.subtotal), 'OK', 'NO CUADRA') AS revision
FROM pedidos p
JOIN detalle_pedidos d ON d.id_pedido = p.id_pedido
GROUP BY p.id_pedido, p.total;
