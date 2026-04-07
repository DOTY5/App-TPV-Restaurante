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

CREATE TABLE IF NOT EXISTS metodo_pago (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(45) NOT NULL
);

-- 2. ENTIDADES PRINCIPALES
CREATE TABLE IF NOT EXISTS producto (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(45) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  categoria_id SMALLINT NOT NULL
);

CREATE TABLE IF NOT EXISTS direccion (
  id INT PRIMARY KEY AUTO_INCREMENT,
  calle_id INT NOT NULL,
  nombre_lugar VARCHAR(45),
  numero VARCHAR(10),
  piso_puerta VARCHAR(10),
  codigo_postal VARCHAR(10)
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
  PRIMARY KEY (cliente_id, direccion_id)
);

CREATE TABLE IF NOT EXISTS venta (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  cliente_id INT,
  numero_ticket VARCHAR(45) UNIQUE NOT NULL,
  monto_total DECIMAL(10,2) NOT NULL,
  monto_subtotal DECIMAL(10,2) AS (monto_total / 1.10),
  monto_impuesto DECIMAL(10,2) AS (monto_total - (monto_total / 1.10)),
  fecha_emision DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS venta_detalle (
  id INT PRIMARY KEY AUTO_INCREMENT,
  venta_id BIGINT NOT NULL,
  producto_id INT NOT NULL,
  cantidad INT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  subtotal DECIMAL(10,2) AS (cantidad * precio_unitario)
);

CREATE TABLE IF NOT EXISTS transaccion (
  id INT PRIMARY KEY AUTO_INCREMENT,
  venta_id BIGINT NOT NULL,
  metodo_pago_id INT NOT NULL,
  monto DECIMAL(10,2) NOT NULL,
  referencia VARCHAR(45)
);

-- 4. DEFINICIÓN DE RELACIONES (FOREIGN KEYS)
ALTER TABLE producto ADD CONSTRAINT fk_prod_cat FOREIGN KEY (categoria_id) REFERENCES categoria (id);
ALTER TABLE direccion ADD CONSTRAINT fk_dir_calle FOREIGN KEY (calle_id) REFERENCES calle (id);

ALTER TABLE cliente_direccion ADD CONSTRAINT fk_cli_dir_c FOREIGN KEY (cliente_id) REFERENCES cliente (id);
ALTER TABLE cliente_direccion ADD CONSTRAINT fk_cli_dir_d FOREIGN KEY (direccion_id) REFERENCES direccion (id);

ALTER TABLE venta ADD CONSTRAINT fk_venta_cli FOREIGN KEY (cliente_id) REFERENCES cliente (id);

ALTER TABLE venta_detalle ADD CONSTRAINT fk_det_v FOREIGN KEY (venta_id) REFERENCES venta (id);
ALTER TABLE venta_detalle ADD CONSTRAINT fk_det_p FOREIGN KEY (producto_id) REFERENCES producto (id);

ALTER TABLE transaccion ADD CONSTRAINT fk_trx_v FOREIGN KEY (venta_id) REFERENCES venta (id);
ALTER TABLE transaccion ADD CONSTRAINT fk_trx_m FOREIGN KEY (metodo_pago_id) REFERENCES metodo_pago (id);
