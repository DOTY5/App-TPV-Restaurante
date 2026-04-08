-- 1. TABLAS MAESTRAS
CREATE TABLE IF NOT EXISTS categoria (
  id SMALLINT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(45) NOT NULL
);

CREATE TABLE IF NOT EXISTS calle (
  id INT PRIMARY KEY AUTO_INCREMENT,
  via_tipo VARCHAR(20) NOT NULL,
  nombre VARCHAR(100) NOT NULL
);

-- 2. ENTIDADES PRINCIPALES
CREATE TABLE IF NOT EXISTS producto (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(45) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  categoria_id SMALLINT NOT NULL,
  CONSTRAINT fk_producto_categoria FOREIGN KEY (categoria_id) REFERENCES categoria (id)
);

CREATE TABLE IF NOT EXISTS direccion (
  id INT PRIMARY KEY AUTO_INCREMENT,
  calle_id INT NOT NULL,
  nombre_lugar VARCHAR(45),
  numero VARCHAR(10),
  piso_puerta VARCHAR(10),
  codigo_postal VARCHAR(10),
  CONSTRAINT fk_direccion_calle FOREIGN KEY (calle_id) REFERENCES calle (id)
);

CREATE TABLE IF NOT EXISTS cliente (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(45),
  telefono VARCHAR(45),
  factura VARCHAR(45),
  registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. TABLAS DE OPERACIÓN
CREATE TABLE IF NOT EXISTS cliente_direccion (
  cliente_id INT NOT NULL,
  direccion_id INT NOT NULL,
  PRIMARY KEY (cliente_id, direccion_id),
  CONSTRAINT fk_cliente_direccion FOREIGN KEY (cliente_id) REFERENCES cliente (id),
  CONSTRAINT fk_direccion_cliente FOREIGN KEY (direccion_id) REFERENCES direccion (id)
);

CREATE TABLE IF NOT EXISTS venta (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  cliente_id INT,
  numero_ticket VARCHAR(45) UNIQUE NOT NULL,
  monto_total DECIMAL(10,2) NOT NULL,
  monto_subtotal DECIMAL(10,2) AS (monto_total / 1.10),
  monto_impuesto DECIMAL(10,2) AS (monto_total - (monto_total / 1.10)),
  fecha_emision DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_venta_cliente FOREIGN KEY (cliente_id) REFERENCES cliente (id)
);

CREATE TABLE IF NOT EXISTS venta_detalle (
  id INT PRIMARY KEY AUTO_INCREMENT,
  venta_id BIGINT NOT NULL,
  producto_id INT NOT NULL,
  cantidad INT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  subtotal DECIMAL(10,2) AS (cantidad * precio_unitario),
  CONSTRAINT fk_venta_detalle FOREIGN KEY (venta_id) REFERENCES venta (id),
  CONSTRAINT fk_venta_producto FOREIGN KEY (producto_id) REFERENCES producto (id)
);

CREATE TABLE IF NOT EXISTS transaccion (
  id INT PRIMARY KEY AUTO_INCREMENT,
  venta_id BIGINT NOT NULL,
  pago_efectivo DECIMAL(10,2) DEFAULT 0.00,
  pago_tarjeta DECIMAL(10,2) DEFAULT 0.00,
  pago_otro DECIMAL(10,2) DEFAULT 0.00,
  monto_total_pagado DECIMAL(10,2) AS (pago_efectivo + pago_tarjeta + pago_otro),
  referencia VARCHAR(45),
  fecha_pago TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_venta_transaccion FOREIGN KEY (venta_id) REFERENCES venta (id)
);
