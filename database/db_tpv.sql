CREATE DATABASE IF NOT EXISTS db_tpv DEFAULT CHARACTER SET utf8;
USE db_tpv;

-- 1. TABLAS MAESTRAS
CREATE TABLE IF NOT EXISTS categoria (
  id SMALLINT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(45) NOT NULL
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS calle (
  id INT PRIMARY KEY AUTO_INCREMENT,
  via_tipo VARCHAR(20) NOT NULL,
  nombre VARCHAR(100) NOT NULL
) ENGINE = InnoDB;

-- 2. ENTIDADES PRINCIPALES
CREATE TABLE IF NOT EXISTS producto (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(45) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  categoria_id SMALLINT NOT NULL
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS direccion (
  id INT PRIMARY KEY AUTO_INCREMENT,
  calle_id INT NOT NULL,
  nombre_lugar VARCHAR(45),
  numero VARCHAR(10),
  piso_puerta VARCHAR(10),
  codigo_postal VARCHAR(10)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS cliente (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(45),
  telefono VARCHAR(45),
  factura VARCHAR(45),
  registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE = InnoDB;

-- 3. TABLAS DE OPERACIÓN
CREATE TABLE IF NOT EXISTS cliente_direccion (
  cliente_id INT NOT NULL,
  direccion_id INT NOT NULL,
  PRIMARY KEY (cliente_id, direccion_id)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS venta (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  cliente_id INT,
  numero_ticket VARCHAR(45) UNIQUE NOT NULL,
  monto_total DECIMAL(10,2) NOT NULL,
  monto_subtotal DECIMAL(10,2) AS (monto_total / 1.10) VIRTUAL,
  monto_impuesto DECIMAL(10,2) AS (monto_total - (monto_total / 1.10)) VIRTUAL,
  fecha_emision DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS venta_detalle (
  id INT PRIMARY KEY AUTO_INCREMENT,
  venta_id BIGINT NOT NULL,
  producto_id INT NOT NULL,
  cantidad INT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  subtotal DECIMAL(10,2) AS (cantidad * precio_unitario) VIRTUAL
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS transaccion (
  id INT PRIMARY KEY AUTO_INCREMENT,
  venta_id BIGINT NOT NULL,
  pago_efectivo DECIMAL(10,2) DEFAULT 0.00,
  pago_tarjeta DECIMAL(10,2) DEFAULT 0.00,
  pago_otro DECIMAL(10,2) DEFAULT 0.00,
  monto_total_pagado DECIMAL(10,2) AS (pago_efectivo + pago_tarjeta + pago_otro) VIRTUAL,
  referencia VARCHAR(45),
  fecha_pago TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE = InnoDB;

-- 4. DEFINICIÓN DE RELACIONES (FOREIGN KEYS)
ALTER TABLE producto 
  ADD CONSTRAINT fk_producto_categoria FOREIGN KEY (categoria_id) REFERENCES categoria (categoria_id);

ALTER TABLE direccion 
  ADD CONSTRAINT fk_direccion_calle FOREIGN KEY (calle_id) REFERENCES calle (calle_id);

ALTER TABLE cliente_direccion 
  ADD CONSTRAINT fk_cliente_direccion FOREIGN KEY (cliente_id) REFERENCES cliente (cliente_id),
  ADD CONSTRAINT fk_direccion_cliente FOREIGN KEY (direccion_id) REFERENCES direccion (direccion_id);

ALTER TABLE venta 
  ADD CONSTRAINT fk_venta_cliente FOREIGN KEY (cliente_id) REFERENCES cliente (cliente_id);

ALTER TABLE venta_detalle 
  ADD CONSTRAINT fk_venta_detalle FOREIGN KEY (venta_id) REFERENCES venta (venta_id),
  ADD CONSTRAINT fk_venta_producto FOREIGN KEY (producto_id) REFERENCES producto (producto_id);

ALTER TABLE transaccion 
  ADD CONSTRAINT fk_venta_transaccion FOREIGN KEY (venta_id) REFERENCES venta (venta_id);
