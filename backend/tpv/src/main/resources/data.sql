-- 1. MAESTROS BÁSICOS (Sin cambios)
MERGE INTO categoria (id, nombre) KEY(id) VALUES 
(1, 'Bebidas'), (2, 'Entrantes'), (3, 'Hamburguesas'), (4, 'Pizzas'), 
(5, 'Ensaladas'), (6, 'Postres'), (7, 'Cafés'), (8, 'Vinos');

MERGE INTO usuario (id, nombre, usuario, contrasena, rol) KEY(id) VALUES 
(1, 'Admin', 'admin', 'hash_1234', 'ADMIN'),
(2, 'Camarero 1', 'ana', 'hash_1234', 'CAMARERO'),
(3, 'Camarero 2', 'carlos', 'hash_1234', 'CAMARERO');

-- 2. PRODUCTOS (Adaptado: Se añade columna 'codigo' y 'estado')
-- Nota: He usado el mismo valor de ID para el CODIGO por simplicidad
MERGE INTO producto (id, nombre, precio, categoria_id, codigo, estado) KEY(id) VALUES 
(1, 'Coca-Cola', 2.50, 1, 1, TRUE), (2, 'Agua 500ml', 1.50, 1, 2, TRUE), (3, 'Cerveza Caña', 2.00, 1, 3, TRUE), (4, 'Vino Copa', 3.50, 8, 4, TRUE),
(5, 'Patatas Bravas', 6.50, 2, 5, TRUE), (6, 'Croquetas Jamón', 8.00, 2, 6, TRUE), (7, 'Calamares', 9.50, 2, 7, TRUE), (8, 'Nachos TPV', 7.50, 2, 8, TRUE),
(9, 'Burger Clásica', 10.50, 3, 9, TRUE), (10, 'Burger Queso', 11.50, 3, 10, TRUE), (11, 'Burger Bacon', 12.50, 3, 11, TRUE), (12, 'Burger Veggie', 11.00, 3, 12, TRUE),
(13, 'Pizza Margarita', 9.00, 4, 13, TRUE), (14, 'Pizza Carbonara', 11.50, 4, 14, TRUE), (15, 'Pizza Barbacoa', 12.00, 4, 15, TRUE), (16, 'Pizza 4 Quesos', 11.00, 4, 16, TRUE),
(17, 'Ensalada César', 8.50, 5, 17, TRUE), (18, 'Tarta Queso', 5.50, 6, 18, TRUE), (19, 'Brownie Nutella', 5.00, 6, 19, TRUE), (20, 'Café Solo', 1.20, 7, 20, TRUE);


-- 3. PEDIDOS (Sin cambios)
MERGE INTO pedido (id, usuario_id, tipo_servicio, referencia_id) KEY(id) VALUES 
(1, 1, 'MESA', '1'), (2, 2, 'MESA', '2'), (3, 2, 'MESA', '3'), (4, 1, 'DOMICILIO', '600111001'),
(5, 3, 'RECOGER', '101'), (6, 2, 'MESA', '4'), (7, 1, 'MESA', '5'), (8, 3, 'DOMICILIO', '600111002'),
(9, 2, 'RECOGER', '102'), (10, 1, 'MESA', '10'), (11, 2, 'MESA', '11'), (12, 2, 'MESA', '12'),
(13, 1, 'DOMICILIO', '600111003'), (14, 3, 'RECOGER', '103'), (15, 2, 'MESA', '6'), (16, 1, 'MESA', '7'),
(17, 3, 'DOMICILIO', '600111004'), (18, 2, 'RECOGER', '104'), (19, 1, 'MESA', '8'), (20, 2, 'MESA', '9');

-- 4. VENTAS (Adaptado: numero_ticket -> n_ticket, monto_total -> monto_total_bruto)
MERGE INTO venta (id, pedido_id, n_ticket, monto_total_bruto) KEY(id) VALUES 
(1, 1, 'T-001', 25.50), (2, 2, 'T-002', 12.00), (3, 3, 'T-003', 45.30), (4, 4, 'T-004', 30.00),
(5, 5, 'T-005', 15.20), (6, 6, 'T-006', 8.50), (7, 7, 'T-007', 22.10), (8, 8, 'T-008', 40.00),
(9, 9, 'T-009', 18.00), (10, 10, 'T-010', 55.40), (11, 11, 'T-011', 12.80), (12, 12, 'T-012', 33.20),
(13, 13, 'T-013', 27.00), (14, 14, 'T-014', 14.50), (15, 15, 'T-015', 60.00), (16, 16, 'T-016', 9.90),
(17, 17, 'T-017', 35.00), (18, 18, 'T-018', 21.30), (19, 19, 'T-019', 42.00), (20, 20, 'T-020', 16.50);

-- 5. TRANSACCIONES (Sin cambios)
MERGE INTO transaccion (id, venta_id, pago_efectivo, pago_tarjeta, pago_otro, referencia) KEY(id) VALUES 
(1, 1, 25.50, 0.00, 0.00, 'Efectivo'), (2, 2, 0.00, 12.00, 0.00, 'Tarjeta'), (3, 3, 45.30, 0.00, 0.00, 'Efectivo'), (4, 4, 30.00, 0.00, 0.00, 'Efectivo'),
(5, 5, 0.00, 15.20, 0.00, 'Tarjeta'), (6, 6, 8.50, 0.00, 0.00, 'Efectivo'), (7, 7, 22.10, 0.00, 0.00, 'Efectivo'), (8, 8, 0.00, 40.00, 0.00, 'Tarjeta'),
(9, 9, 18.00, 0.00, 0.00, 'Efectivo'), (10, 10, 55.40, 0.00, 0.00, 'Efectivo'), (11, 11, 0.00, 12.80, 0.00, 'Tarjeta'), (12, 12, 33.20, 0.00, 0.00, 'Efectivo'),
(13, 13, 27.00, 0.00, 0.00, 'Efectivo'), (14, 14, 14.50, 0.00, 0.00, 'Efectivo'), (15, 15, 0.00, 60.00, 0.00, 'Tarjeta'), (16, 16, 9.90, 0.00, 0.00, 'Efectivo'),
(17, 17, 35.00, 0.00, 0.00, 'Efectivo'), (18, 18, 0.00, 21.30, 0.00, 'Tarjeta'), (19, 19, 42.00, 0.00, 0.00, 'Efectivo'), (20, 20, 16.50, 0.00, 0.00, 'Efectivo');
