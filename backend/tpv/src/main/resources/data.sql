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

-- 1. Pedidos (Creamos 10)
INSERT INTO pedido (usuario_id, tipo_servicio, referencia_id) VALUES 
(1, 'MESA', 'Mesa-2'), (1, 'MESA', 'Mesa-5'), (1, 'DOMICILIO', '600111222'), 
(1, 'RECOGER', 'Ticket-102'), (1, 'MESA', 'Mesa-10'), (1, 'DOMICILIO', '666555444'),
(1, 'RECOGER', 'Ticket-103'), (1, 'MESA', 'Mesa-3'), (1, 'MESA', 'Mesa-8'),
(1, 'DOMICILIO', '699888777');

-- 2. Ventas (Omitimos monto_subtotal y monto_impuesto, H2 los genera)
INSERT INTO venta (pedido_id, cliente_id, numero_ticket, monto_total, fecha_emision) VALUES 
(1, 1, 'T-002', 45.00, CURRENT_TIMESTAMP),
(2, NULL, 'T-003', 12.50, CURRENT_TIMESTAMP),
(3, NULL, 'T-004', 32.80, CURRENT_TIMESTAMP),
(4, NULL, 'T-005', 15.00, CURRENT_TIMESTAMP),
(5, 1, 'T-006', 60.50, CURRENT_TIMESTAMP),
(6, NULL, 'T-007', 22.00, CURRENT_TIMESTAMP),
(7, NULL, 'T-008', 8.50, CURRENT_TIMESTAMP),
(8, 1, 'T-009', 110.20, CURRENT_TIMESTAMP),
(9, NULL, 'T-010', 25.00, CURRENT_TIMESTAMP),
(10, NULL, 'T-011', 18.90, CURRENT_TIMESTAMP);

-- 3. Detalles de Pedido (Omitimos columna 'subtotal', H2 la genera)
INSERT INTO pedido_detalle (pedido_id, producto_id, cantidad, precio_unitario) VALUES 
(1, 1, 2, 2.50), (1, 3, 3, 13.33),
(2, 3, 1, 12.50),
(3, 3, 2, 12.50), (3, 1, 3, 2.60),
(4, 4, 2, 7.50),
(5, 3, 4, 12.50), (5, 2, 1, 10.50);

-- 4. Transacciones (Omitimos monto_total_pagado, H2 la genera)
INSERT INTO transaccion (venta_id, pago_efectivo, pago_tarjeta, pago_otro, referencia) VALUES 
(1, 45.00, 0.00, 0.00, 'Efectivo'),
(2, 0.00, 12.50, 0.00, 'Tarjeta'),
(3, 32.80, 0.00, 0.00, 'Efectivo'),
(4, 10.00, 5.00, 0.00, 'Mixto'),
(5, 0.00, 60.50, 0.00, 'Tarjeta'),
(6, 22.00, 0.00, 0.00, 'Efectivo'),
(7, 8.50, 0.00, 0.00, 'Efectivo'),
(8, 50.00, 60.20, 0.00, 'Dividido'),
(9, 0.00, 25.00, 0.00, 'Datafono 1'),
(10, 18.90, 0.00, 0.00, 'Caja');