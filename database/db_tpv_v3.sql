CREATE SCHEMA IF NOT EXISTS db_tpv DEFAULT CHARACTER SET utf8mb3;
USE db_tpv;

-- 1. TABLAS CON PK INTEGRADAS

CREATE TABLE IF NOT EXISTS calle (
  id INT NOT NULL AUTO_INCREMENT,
  via_tipo VARCHAR(20) NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  PRIMARY KEY (id)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS categoria (
  id SMALLINT NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(45) NOT NULL,
  PRIMARY KEY (id)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS empresa (
  id INT NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  nif VARCHAR(20) NOT NULL,
  direccion VARCHAR(150) NULL,
  telefono VARCHAR(20) NULL,
  email VARCHAR(45) NULL,
  web VARCHAR(45) NULL,
  logo_url VARCHAR(255) NULL,
  iva_porcentaje DECIMAL(5,2) NULL DEFAULT 10.00,
  PRIMARY KEY (id)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS usuario (
  id INT NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(45) NOT NULL,
  usuario VARCHAR(45) NOT NULL,
  contrasena VARCHAR(255) NOT NULL,
  rol ENUM('ADMIN', 'CAMARERO', 'COCINA', 'REPARTIDOR') NOT NULL,
  PRIMARY KEY (id),
  UNIQUE INDEX usuario_idx (usuario)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS cliente (
  id INT NOT NULL AUTO_INCREMENT,
  nombre_fiscal VARCHAR(100) NOT NULL,
  nif VARCHAR(20) NOT NULL,
  direccion_fiscal VARCHAR(150) NULL,
  telefono VARCHAR(45) NULL,
  email VARCHAR(45) NULL,
  registro TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS direccion (
  id INT NOT NULL AUTO_INCREMENT,
  calle_id INT NOT NULL,
  nombre_lugar VARCHAR(45) NULL,
  numero VARCHAR(10) NULL,
  piso_puerta VARCHAR(10) NULL,
  codigo_postal VARCHAR(10) NULL,
  PRIMARY KEY (id)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS comer_cache (
  mesa SMALLINT NOT NULL,
  n_personas SMALLINT NOT NULL,
  hora_terminado TIMESTAMP NULL,
  PRIMARY KEY (mesa)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS domicilio (
  id BIGINT NOT NULL AUTO_INCREMENT,
  telefono VARCHAR(20) NOT NULL,
  direccion_id INT NOT NULL,
  hora_deseada TIMESTAMP NULL,
  detalles VARCHAR(255) NULL,
  PRIMARY KEY (id),
  INDEX telefono_idx (telefono)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS domicilio_cache (
  telefono VARCHAR(20) NOT NULL,
  hora_deseada TIMESTAMP NULL,
  direccion_id INT NOT NULL,
  detalles VARCHAR(255) NULL,
  PRIMARY KEY (telefono)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS recoger (
  id BIGINT NOT NULL AUTO_INCREMENT,
  n_ticket SMALLINT NOT NULL,
  nombre VARCHAR(45) NULL,
  hora_recogida TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX n_ticket_idx (n_ticket)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS recoger_cache (
  n_ticket SMALLINT NOT NULL,
  nombre VARCHAR(45) NULL,
  hora_recogida TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (n_ticket)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS reserva (
  id INT NOT NULL AUTO_INCREMENT,
  telefono VARCHAR(20) NOT NULL,
  fecha DATETIME NOT NULL,
  n_personas SMALLINT NOT NULL,
  detalles VARCHAR(255) NULL,
  estado ENUM('PENDIENTE', 'CONFIRMADA', 'CANCELADA', 'FINALIZADA') NOT NULL DEFAULT 'PENDIENTE',
  PRIMARY KEY (id)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS comer (
  id BIGINT NOT NULL AUTO_INCREMENT,
  mesa SMALLINT NULL,
  n_personas SMALLINT NOT NULL,
  hora_terminado TIMESTAMP NULL,
  PRIMARY KEY (id),
  INDEX mesa_idx (mesa)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS producto (
  id INT NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(45) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  categoria_id SMALLINT NOT NULL,
  PRIMARY KEY (id)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS pedido (
  id BIGINT NOT NULL AUTO_INCREMENT,
  usuario_id INT NOT NULL,
  tipo_servicio ENUM('MESA', 'RECOGER', 'DOMICILIO') NOT NULL,
  referencia_id VARCHAR(20) NOT NULL,
  fecha TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX tipo_servicio_idx (tipo_servicio)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS pedido_detalle (
  id BIGINT NOT NULL AUTO_INCREMENT,
  pedido_id BIGINT NOT NULL,
  producto_id INT NOT NULL,
  cantidad SMALLINT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  subtotal DECIMAL(10,2) GENERATED ALWAYS AS (cantidad * precio_unitario) VIRTUAL,
  PRIMARY KEY (id)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS venta (
  id BIGINT NOT NULL AUTO_INCREMENT,
  pedido_id BIGINT NOT NULL,
  cliente_id INT NULL,
  numero_ticket VARCHAR(45) NOT NULL,
  monto_total DECIMAL(10,2) NOT NULL,
  monto_subtotal DECIMAL(10,2) GENERATED ALWAYS AS (monto_total / 1.10) VIRTUAL,
  monto_impuesto DECIMAL(10,2) GENERATED ALWAYS AS (monto_total - (monto_total / 1.10)) VIRTUAL,
  fecha_emision DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE INDEX numero_ticket_idx (numero_ticket)
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS transaccion (
  id INT NOT NULL AUTO_INCREMENT,
  venta_id BIGINT NOT NULL,
  pago_efectivo DECIMAL(10,2) NULL DEFAULT 0.00,
  pago_tarjeta DECIMAL(10,2) NULL DEFAULT 0.00,
  pago_otro DECIMAL(10,2) NULL DEFAULT 0.00,
  monto_total_pagado DECIMAL(10,2) GENERATED ALWAYS AS (pago_efectivo + pago_tarjeta + pago_otro) VIRTUAL,
  referencia VARCHAR(45) NULL,
  fecha TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE = InnoDB;


-- 2. SEPARACIÓN DE LLAVES FORÁNEAS (FK)

ALTER TABLE direccion 
  ADD CONSTRAINT fk_direccion_calle FOREIGN KEY (calle_id) REFERENCES calle (id);

ALTER TABLE domicilio 
  ADD CONSTRAINT fk_domicilio_direccion FOREIGN KEY (direccion_id) REFERENCES direccion (id);

ALTER TABLE domicilio_cache 
  ADD CONSTRAINT fk_domicilio_cache FOREIGN KEY (direccion_id) REFERENCES direccion (id);

ALTER TABLE producto 
  ADD CONSTRAINT fk_producto_categoria FOREIGN KEY (categoria_id) REFERENCES categoria (id);

ALTER TABLE pedido_detalle 
  ADD CONSTRAINT fk_venta_producto FOREIGN KEY (producto_id) REFERENCES producto (id),
  ADD CONSTRAINT fk_pedido_detalle FOREIGN KEY (pedido_id) REFERENCES pedido (id);

ALTER TABLE pedido
  ADD CONSTRAINT fk_pedido_usuario FOREIGN KEY (usuario_id) REFERENCES usuario (id);

ALTER TABLE venta 
  ADD CONSTRAINT fk_venta_cliente FOREIGN KEY (cliente_id) REFERENCES cliente (id),
  ADD CONSTRAINT fk_venta_pedido FOREIGN KEY (pedido_id) REFERENCES pedido (id);

ALTER TABLE transaccion 
  ADD CONSTRAINT fk_venta_transaccion FOREIGN KEY (venta_id) REFERENCES venta (id);
