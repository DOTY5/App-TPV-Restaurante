-- H2 no requiere especificar CHARSET en el CREATE SCHEMA
-- CREATE SCHEMA IF NOT EXISTS db_tpv;
-- SET SCHEMA db_tpv;

-- 1. TABLAS CON PK INTEGRADAS

CREATE TABLE IF NOT EXISTS calle (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  via_tipo VARCHAR(20) NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categoria (
  id SMALLINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(45) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS empresa (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  nif VARCHAR(20) NOT NULL,
  direccion VARCHAR(150),
  telefono VARCHAR(20),
  email VARCHAR(45),
  web VARCHAR(45),
  logo_url VARCHAR(255),
  iva_porcentaje DECIMAL(5,2) DEFAULT 10.00,
  activa BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS usuario (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(45) NOT NULL,
  usuario VARCHAR(45) NOT NULL,
  contrasena VARCHAR(255) NOT NULL,
  rol ENUM('ADMIN', 'CAMARERO', 'COCINA', 'REPARTIDOR') NOT NULL,
  activa BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT idx_usuario UNIQUE (usuario)
);

CREATE TABLE IF NOT EXISTS cliente (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre_fiscal VARCHAR(100) NOT NULL,
  nif VARCHAR(20) NOT NULL,
  direccion_fiscal VARCHAR(150),
  telefono VARCHAR(45),
  email VARCHAR(45),
  registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS direccion (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  calle_id INT NOT NULL,
  nombre_lugar VARCHAR(45),
  numero VARCHAR(10),
  piso_puerta VARCHAR(10),
  codigo_postal VARCHAR(10),
  detalles VARCHAR(255),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS comer (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  mesa INT NOT NULL,
  n_personas SMALLINT NOT NULL,
  hora_terminado TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE INDEX idx_mesa ON comer(mesa);

CREATE TABLE IF NOT EXISTS comer_cache (
  mesa INT NOT NULL PRIMARY KEY,
  n_personas SMALLINT NOT NULL,
  hora_terminado TIMESTAMP
);

CREATE TABLE IF NOT EXISTS domicilio (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  telefono VARCHAR(20) NOT NULL,
  direccion_id INT NOT NULL,
  hora_deseada TIMESTAMP,
  detalles VARCHAR(255),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE INDEX idx_telefono ON domicilio(telefono);

CREATE TABLE IF NOT EXISTS domicilio_cache (
  telefono VARCHAR(20) NOT NULL PRIMARY KEY,
  hora_deseada TIMESTAMP,
  direccion_id INT,
  detalles VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS recoger (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  n_ticket INT NOT NULL,
  nombre VARCHAR(45),
  hora_recogida TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE INDEX idx_n_ticket ON recoger(n_ticket);

CREATE TABLE IF NOT EXISTS recoger_cache (
  n_ticket INT NOT NULL PRIMARY KEY,
  nombre VARCHAR(45),
  hora_recogida TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reserva (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(45) NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  fecha DATETIME NOT NULL,
  n_personas SMALLINT NOT NULL,
  detalles VARCHAR(255),
  estado ENUM('PENDIENTE', 'CONFIRMADA', 'CANCELADA', 'FINALIZADA') DEFAULT 'PENDIENTE' NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS producto (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(45) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  categoria_id SMALLINT NOT NULL,
  codigo VARCHAR(10) NOT NULL,
  estado BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT idx_codigo UNIQUE (codigo)
);

CREATE TABLE IF NOT EXISTS pedido (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT,
  tipo_servicio ENUM('MESA', 'RECOGER', 'DOMICILIO') NOT NULL,
  referencia_id VARCHAR(20) NOT NULL,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE INDEX idx_tipo_servicio ON pedido(tipo_servicio);
CREATE INDEX idx_pedido_fecha ON pedido(fecha);
CREATE INDEX idx_pedido_referencia ON pedido(referencia_id);

CREATE TABLE IF NOT EXISTS pedido_detalle (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  pedido_id BIGINT NOT NULL,
  producto_id INT NOT NULL,
  nombre_producto VARCHAR(45) NOT NULL,
  cantidad SMALLINT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  descuento DECIMAL(10,2) DEFAULT 0.00,
  subtotal DECIMAL(10,2) AS ((cantidad * precio_unitario) - descuento),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE INDEX idx_detalle_pedido_id ON pedido_detalle(pedido_id);

CREATE TABLE IF NOT EXISTS pedido_detalle_cache (
  referencia_id VARCHAR(20) NOT NULL,
  producto_id INT NOT NULL,
  codigo VARCHAR(10) NOT NULL,
  nombre_producto VARCHAR(45) NOT NULL,
  cantidad SMALLINT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  descuento DECIMAL(10,2) DEFAULT 0.00,
  subtotal DECIMAL(10,2) AS ((cantidad * precio_unitario) - descuento),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (referencia_id, producto_id, precio_unitario)
);

CREATE TABLE IF NOT EXISTS venta (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  pedido_id BIGINT NOT NULL,
  cliente_id INT,
  n_ticket VARCHAR(45) NOT NULL,
  monto_total_bruto DECIMAL(10,2) NOT NULL,
  monto_descuento DECIMAL(10,2) DEFAULT 0.00,
  monto_total DECIMAL(10,2) AS (monto_total_bruto - monto_descuento),
  iva DECIMAL(5,2) NOT NULL DEFAULT 10.00,
  monto_subtotal DECIMAL(10,2) AS ((monto_total_bruto - monto_descuento) / (1 + (iva / 100))),
  monto_impuesto DECIMAL(10,2) AS ((monto_total_bruto - monto_descuento) - ((monto_total_bruto - monto_descuento) / (1 + (iva / 100)))),
  fecha_emision DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT idx_n_ticket UNIQUE (n_ticket)
);
CREATE INDEX idx_venta_fecha ON venta(fecha_emision);

CREATE TABLE IF NOT EXISTS transaccion (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  venta_id BIGINT NOT NULL,
  pago_efectivo DECIMAL(10,2) DEFAULT 0.00,
  pago_tarjeta DECIMAL(10,2) DEFAULT 0.00,
  pago_otro DECIMAL(10,2) DEFAULT 0.00,
  monto_total_pagado DECIMAL(10,2) AS (pago_efectivo + pago_tarjeta + pago_otro),
  referencia VARCHAR(45),
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE INDEX idx_transaccion_fecha ON transaccion(fecha);
CREATE INDEX idx_transaccion_venta_id ON transaccion(venta_id);

-- 2. SEPARACIÓN DE LLAVES FORÁNEAS (FK)

ALTER TABLE direccion ADD CONSTRAINT fk_direccion_calle FOREIGN KEY (calle_id) REFERENCES calle (id);
ALTER TABLE domicilio ADD CONSTRAINT fk_domicilio_direccion FOREIGN KEY (direccion_id) REFERENCES direccion (id);
ALTER TABLE domicilio_cache ADD CONSTRAINT fk_domicilio_cache FOREIGN KEY (direccion_id) REFERENCES direccion (id);
ALTER TABLE producto ADD CONSTRAINT fk_producto_categoria FOREIGN KEY (categoria_id) REFERENCES categoria (id);
ALTER TABLE pedido_detalle ADD CONSTRAINT fk_venta_producto FOREIGN KEY (producto_id) REFERENCES producto (id);
ALTER TABLE pedido_detalle ADD CONSTRAINT fk_pedido_detalle FOREIGN KEY (pedido_id) REFERENCES pedido (id);
ALTER TABLE pedido ADD CONSTRAINT fk_pedido_usuario FOREIGN KEY (usuario_id) REFERENCES usuario (id);
ALTER TABLE venta ADD CONSTRAINT fk_venta_cliente FOREIGN KEY (cliente_id) REFERENCES cliente (id);
ALTER TABLE venta ADD CONSTRAINT fk_venta_pedido FOREIGN KEY (pedido_id) REFERENCES pedido (id);
ALTER TABLE transaccion ADD CONSTRAINT fk_venta_transaccion FOREIGN KEY (venta_id) REFERENCES venta (id);

-- Vistas (Permanecen igual ya que los campos base no afectan su lógica)
CREATE OR REPLACE VIEW vista_historial_ventas AS
SELECT 
    v.id, 
    v.n_ticket, 
    v.monto_total_bruto, 
    v.fecha_emision,
    p.referencia_id, 
    p.tipo_servicio,
    t.pago_efectivo, 
    t.pago_tarjeta, 
    t.pago_otro, 
    t.monto_total_pagado
FROM venta v
JOIN pedido p ON v.pedido_id = p.id
LEFT JOIN transaccion t ON v.id = t.venta_id;

CREATE OR REPLACE VIEW vista_resumen_mensual AS
SELECT 
    YEAR(v.fecha_emision) AS anio,
    MONTH(v.fecha_emision) AS mes_num,
    COUNT(v.id) AS cantidad_tickets,
    SUM(t.pago_efectivo) AS total_efectivo,
    SUM(t.pago_tarjeta) AS total_tarjeta,
    SUM(t.pago_otro) AS total_otro,
    SUM(t.monto_total_pagado) AS total_pagado,
    SUM(v.monto_total_bruto) AS total_bruto
FROM venta v
LEFT JOIN transaccion t ON v.id = t.venta_id
GROUP BY YEAR(v.fecha_emision), MONTH(v.fecha_emision)
ORDER BY anio DESC, mes_num DESC;

CREATE OR REPLACE VIEW vista_productos_categorias AS
SELECT 
    p.id, 
    p.nombre, 
    p.precio, 
    c.nombre AS nombre_categoria
FROM producto p
LEFT JOIN categoria c ON p.categoria_id = c.id;

CREATE OR REPLACE VIEW vista_direccion_completa AS
SELECT 
    d.id AS direccion_id,
    c.via_tipo,
    c.nombre AS nombre_calle,
    d.numero,
    d.piso_puerta,
    d.codigo_postal,
    d.nombre_lugar,
    d.detalles
FROM direccion d
JOIN calle c ON d.calle_id = c.id;

CREATE OR REPLACE VIEW vista_detalles_pedido AS
SELECT 
    p.id AS pedido_id,
    p.fecha,
    p.tipo_servicio,
    p.referencia_id,
    pd.id AS linea_id,
    pd.producto_id,
    pd.nombre_producto,
    pd.cantidad,
    pd.precio_unitario,
    pd.descuento,
    pd.subtotal
FROM pedido p
JOIN pedido_detalle pd ON p.id = pd.pedido_id;

CREATE OR REPLACE VIEW vista_detalles_cache AS
SELECT 
    'MESA' AS tipo_servicio,
    CAST(c.mesa AS VARCHAR(20)) AS referencia_id,
    dc.producto_id,
    dc.codigo,
    dc.nombre_producto,
    dc.cantidad,
    dc.precio_unitario,
    dc.descuento,
    dc.subtotal,
    dc.created_at
FROM comer_cache c
JOIN pedido_detalle_cache dc ON CAST(c.mesa AS VARCHAR(20)) = dc.referencia_id
UNION ALL
SELECT 
    'DOMICILIO' AS tipo_servicio,
    CAST(d.telefono AS VARCHAR(20)) AS referencia_id,
    dc.producto_id,
    dc.codigo,
    dc.nombre_producto,
    dc.cantidad,
    dc.precio_unitario,
    dc.descuento,
    dc.subtotal,
    dc.created_at
FROM domicilio_cache d
JOIN pedido_detalle_cache dc ON d.telefono = dc.referencia_id
UNION ALL
SELECT 
    'RECOGER' AS tipo_servicio,
    CAST(r.n_ticket AS VARCHAR(20)) AS referencia_id,
    dc.producto_id,
    dc.codigo,
    dc.nombre_producto,
    dc.cantidad,
    dc.precio_unitario,
    dc.descuento,
    dc.subtotal,
    dc.created_at
FROM recoger_cache r
JOIN pedido_detalle_cache dc ON CAST(r.n_ticket AS VARCHAR(20)) = dc.referencia_id;
