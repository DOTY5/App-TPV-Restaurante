-- 1. Maestros Básicos
INSERT INTO calle (via_tipo, nombre) VALUES ('Calle', 'Mayor'), ('Avenida', 'Constitución'), ('Plaza', 'España');
INSERT INTO categoria (nombre) VALUES ('Bebidas'), ('Entrantes'), ('Platos Principales'), ('Postres');
INSERT INTO empresa (nombre, nif, direccion, telefono, email, iva_porcentaje) 
VALUES ('Mi TPV Restaurante SL', 'B12345678', 'Calle Mayor 1, Madrid', '910000000', 'info@mitpv.com', 10.00);

-- 2. Usuarios (Contraseña '1234' como ejemplo)
INSERT INTO usuario (nombre, usuario, contrasena, rol) VALUES 
('Juan Admin', 'admin', 'hash_1234', 'ADMIN'),
('Ana Camarera', 'ana', 'hash_1234', 'CAMARERO'),
('Carlos Repartidor', 'carlos', 'hash_1234', 'REPARTIDOR');

-- 3. Clientes y Direcciones
INSERT INTO cliente (nombre_fiscal, nif, direccion_fiscal, telefono, email) 
VALUES ('Empresa Cliente S.A.', 'A87654321', 'Av. Libertad 5', '600111222', 'cliente@empresa.com');

INSERT INTO direccion (calle_id, nombre_lugar, numero, piso_puerta, codigo_postal) 
VALUES (1, 'Edificio Centro', '10', '2B', '28001'), (2, 'Casa Unifamiliar', '45', NULL, '28002');

-- 4. Productos
INSERT INTO producto (nombre, precio, categoria_id) VALUES 
('Coca-Cola', 2.50, 1), 
('Bravas', 6.00, 2), 
('Hamburguesa Pro', 12.50, 3), 
('Tarta Queso', 5.50, 4);

-- 5. Cachés (Pedidos en curso)
INSERT INTO comer_cache (mesa, n_personas) VALUES (1, 4), (5, 2);
INSERT INTO domicilio_cache (telefono, direccion_id, detalles) VALUES ('666555444', 1, 'Llamar al timbre que no funciona');
INSERT INTO recoger_cache (n_ticket, nombre) VALUES (101, 'Laura G.');

-- 6. Pedido y Detalles (Simulación de un pedido finalizado)
INSERT INTO pedido (usuario_id, tipo_servicio, referencia_id) VALUES (2, 'MESA', 'Mesa-1');

INSERT INTO pedido_detalle (pedido_id, producto_id, cantidad, precio_unitario) VALUES 
(1, 1, 2, 2.50), -- 2 Cocas
(1, 3, 1, 12.50); -- 1 Hamburguesa

-- 7. Venta y Transacción (Cierre de caja)
-- Nota: monto_subtotal y monto_impuesto se calculan solos por ser columnas AS en H2
INSERT INTO venta (pedido_id, cliente_id, numero_ticket, monto_total) 
VALUES (1, 1, 'T-2024-0001', 17.50);

-- El monto_total_pagado se calcula solo
INSERT INTO transaccion (venta_id, pago_efectivo, pago_tarjeta, referencia) 
VALUES (1, 20.00, 0.00, 'Pago en efectivo');
