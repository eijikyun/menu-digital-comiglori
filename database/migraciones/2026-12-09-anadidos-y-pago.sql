-- Migración para una base menu_digital_db ya creada: añadidos por producto y datos del pago.
-- Se puede ejecutar más de una vez sin duplicar nada.
USE menu_digital_db;

CREATE TABLE IF NOT EXISTS anadidos (
    id_anadido INT AUTO_INCREMENT NOT NULL,
    nombre_anadido VARCHAR(40) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    activo BOOLEAN NOT NULL DEFAULT 1,
    creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_anadidos PRIMARY KEY (id_anadido),
    CONSTRAINT uq_anadidos_nombre UNIQUE (nombre_anadido),
    CONSTRAINT chk_precio_anadido CHECK (precio > 0)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS producto_anadidos (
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

INSERT IGNORE INTO anadidos (nombre_anadido, precio) VALUES ('Carne', 1000.00), ('Queso', 500.00);
INSERT IGNORE INTO producto_anadidos (id_producto, id_anadido)
SELECT p.id_producto, a.id_anadido FROM productos p CROSS JOIN anadidos a
WHERE p.tipo = 'Arepa' AND a.nombre_anadido IN ('Carne', 'Queso');

-- MySQL 8 no tiene ADD COLUMN IF NOT EXISTS: se revisa la columna antes de agregarla
SET @existe = (SELECT COUNT(*) FROM information_schema.COLUMNS
               WHERE TABLE_SCHEMA = 'menu_digital_db' AND TABLE_NAME = 'comprobantes'
                 AND COLUMN_NAME = 'valor_recibido');
SET @cambio = IF(@existe = 0,
    'ALTER TABLE comprobantes
        ADD COLUMN valor_recibido DECIMAL(10,2) NULL AFTER monto_total,
        ADD COLUMN cambio DECIMAL(10,2) NULL AFTER valor_recibido,
        ADD CONSTRAINT chk_recibido_comprobante CHECK (valor_recibido IS NULL OR valor_recibido >= monto_total),
        ADD CONSTRAINT chk_cambio_comprobante CHECK (cambio IS NULL OR cambio = valor_recibido - monto_total)',
    'SELECT 1');
PREPARE paso FROM @cambio;
EXECUTE paso;
DEALLOCATE PREPARE paso;
