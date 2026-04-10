-- H2 no requiere especificar CHARSET en el CREATE SCHEMA
CREATE SCHEMA IF NOT EXISTS db_tpv;
SET SCHEMA db_tpv;

-- 1. TABLAS CON PK INTEGRADAS

CREATE TABLE IF NOT EXISTS calle (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  via_tipo VARCHAR(20) NOT NULL,
  nombre VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS categoria (
  id SMALLINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(45) NOT NULL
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
  iva_porcentaje DECIMAL(5,2) DEFAULT 10.00
);

CREATE TABLE IF NOT EXISTS usuario (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(45) NOT NULL,
  usuario VARCHAR(45) NOT NULL,
  contrasena VARCHAR(255) NOT NULL,
  rol ENUM('ADMIN', 'CAMARERO', 'COCINA', 'REPARTIDOR') NOT NULL,
  CONSTRAINT usuario_idx UNIQUE (usuario)
);

CREATE TABLE IF NOT EXISTS cliente (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre_fiscal VARCHAR(100) NOT NULL,
  nif VARCHAR(20) NOT NULL,
  direccion_fiscal VARCHAR(150),
  telefono VARCHAR(45),
  email VARCHAR(45),
  registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS direccion (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  calle_id INT NOT NULL,
  nombre_lugar VARCHAR(45),
  numero VARCHAR(10),
  piso_puerta VARCHAR(10),
  codigo_postal VARCHAR(10)
);

CREATE TABLE IF NOT EXISTS comer_cache (
  mesa SMALLINT NOT NULL PRIMARY KEY,
  n_personas SMALLINT NOT NULL,
  hora_terminado TIMESTAMP
);

CREATE TABLE IF NOT EXISTS domicilio (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  telefono VARCHAR(20) NOT NULL,
  direccion_id INT NOT NULL,
  hora_deseada TIMESTAMP,
  detalles VARCHAR(255)
);
CREATE INDEX telefono_idx ON domicilio(telefono);

CREATE TABLE IF NOT EXISTS domicilio_cache (
  telefono VARCHAR(20) NOT NULL PRIMARY KEY,
  hora_deseada TIMESTAMP,
  direccion_id INT NOT NULL,
  detalles VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS recoger (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  n_ticket SMALLINT NOT NULL,
  nombre VARCHAR(45),
  hora_recogida TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX n_ticket_idx ON recoger(n_ticket);

CREATE TABLE IF NOT EXISTS recoger_cache (
  n_ticket SMALLINT NOT NULL PRIMARY KEY,
  nombre VARCHAR(45),
  hora_recogida TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reserva (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  telefono VARCHAR(20) NOT NULL,
  fecha DATETIME NOT NULL,
  n_personas SMALLINT NOT NULL,
  detalles VARCHAR(255),
  estado ENUM('PENDIENTE', 'CONFIRMADA', 'CANCELADA', 'FINALIZADA') DEFAULT 'PENDIENTE' NOT NULL
);

CREATE TABLE IF NOT EXISTS comer (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  mesa SMALLINT,
  n_personas SMALLINT NOT NULL,
  hora_terminado TIMESTAMP
);
CREATE INDEX mesa_idx ON comer(mesa);

CREATE TABLE IF NOT EXISTS producto (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(45) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  categoria_id SMALLINT NOT NULL
);

CREATE TABLE IF NOT EXISTS pedido (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  tipo_servicio ENUM('MESA', 'RECOGER', 'DOMICILIO') NOT NULL,
  referencia_id VARCHAR(20) NOT NULL,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX tipo_servicio_idx ON pedido(tipo_servicio);

CREATE TABLE IF NOT EXISTS pedido_detalle (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  pedido_id BIGINT NOT NULL,
  producto_id INT NOT NULL,
  cantidad SMALLINT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  -- Sintaxis H2 para columnas generadas
  subtotal DECIMAL(10,2) AS (cantidad * precio_unitario)
);

CREATE TABLE IF NOT EXISTS venta (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  pedido_id BIGINT NOT NULL,
  cliente_id INT,
  numero_ticket VARCHAR(45) NOT NULL,
  monto_total DECIMAL(10,2) NOT NULL,
  monto_subtotal DECIMAL(10,2) AS (monto_total / 1.10),
  monto_impuesto DECIMAL(10,2) AS (monto_total - (monto_total / 1.10)),
  fecha_emision DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT numero_ticket_idx UNIQUE (numero_ticket)
);

CREATE TABLE IF NOT EXISTS transaccion (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  venta_id BIGINT NOT NULL,
  pago_efectivo DECIMAL(10,2) DEFAULT 0.00,
  pago_tarjeta DECIMAL(10,2) DEFAULT 0.00,
  pago_otro DECIMAL(10,2) DEFAULT 0.00,
  monto_total_pagado DECIMAL(10,2) AS (pago_efectivo + pago_tarjeta + pago_otro),
  referencia VARCHAR(45),
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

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
