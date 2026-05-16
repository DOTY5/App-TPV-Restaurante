-- 1. MAESTROS BÁSICOS (Sin cambios)
MERGE INTO categoria (id, nombre) KEY(id) VALUES 
(1, 'Bebidas'), (2, 'Entrantes'), (3, 'Hamburguesas'), (4, 'Pizzas'), 
(5, 'Ensaladas'), (6, 'Postres'), (7, 'Cafés'), (8, 'Vinos');

MERGE INTO usuario (id, nombre, usuario, contrasena, rol) KEY(id) VALUES 
(1, 'Admin', 'admin', 'hash_1234', 'ADMIN'),
(2, 'Camarero 1', 'ana', 'hash_1234', 'CAMARERO'),
(3, 'Camarero 2', 'carlos', 'hash_1234', 'CAMARERO');

MERGE INTO producto (id, nombre, precio, categoria_id, codigo, estado) KEY(id) VALUES 
(1, 'Coca-Cola', 2.50, 1, 1, TRUE), (2, 'Agua 500ml', 1.50, 1, 2, TRUE), (3, 'Cerveza Caña', 2.00, 1, 3, TRUE), (4, 'Vino Copa', 3.50, 8, 4, TRUE),
(5, 'Patatas Bravas', 6.50, 2, 5, TRUE), (6, 'Croquetas Jamón', 8.00, 2, 6, TRUE), (7, 'Calamares', 9.50, 2, 7, TRUE), (8, 'Nachos TPV', 7.50, 2, 8, TRUE),
(9, 'Burger Clásica', 10.50, 3, 9, TRUE), (10, 'Burger Queso', 11.50, 3, 10, TRUE), (11, 'Burger Bacon', 12.50, 3, 11, TRUE), (12, 'Burger Veggie', 11.00, 3, 12, TRUE),
(13, 'Pizza Margarita', 9.00, 4, 13, TRUE), (14, 'Pizza Carbonara', 11.50, 4, 14, TRUE), (15, 'Pizza Barbacoa', 12.00, 4, 15, TRUE), (16, 'Pizza 4 Quesos', 11.00, 4, 16, TRUE),
(17, 'Ensalada César', 8.50, 5, 17, TRUE), (18, 'Tarta Queso', 5.50, 6, 18, TRUE), (19, 'Brownie Nutella', 5.00, 6, 19, TRUE), (20, 'Café Solo', 1.20, 7, 20, TRUE);

MERGE INTO empresa (id, nombre, nif, direccion, telefono, email, web, logo_url, iva_porcentaje, activa) 
KEY(id) VALUES 
(1, 'Tecnología Avanzada S.A.', 'A12345678', 'Calle Falsa 123, Madrid', '912345678', 'contacto@tecnologia.com', 'https://tecnologia.com', 'https://placeholder.com', 21.00, FALSE),
(2, 'Alimentos del Sur SL', 'B98765432', 'Av. de la Constitución 45, Sevilla', '954001122', 'info@alimentosur.es', 'www.alimentosur.es', 'https://placeholder.com', 10.00, TRUE),
(3, 'Consultoría Express', 'C55667788', 'Paseo de Gracia 10, Barcelona', '933445566', 'admin@consexpress.cat', 'www.consexpress.cat', 'https://placeholder.com', 4.00, FALSE);

-- Inserción de 3 usuarios de prueba
MERGE INTO usuario (id, nombre, usuario, contrasena, rol, activa) 
KEY(id) VALUES 
(1, 'Administrador', 'admin', '1234', 'ADMIN', TRUE),
(2, 'Ana Camarera', 'ana', '1234', 'CAMARERO', FALSE),
(3, 'Roberto Cocina', 'rober', '1234', 'COCINA', FALSE);

MERGE INTO cliente (id, nombre_fiscal, nif, direccion_fiscal, telefono, email, registro) KEY(id)
VALUES 
  (1, 'Juan Pérez García', '12345678Z', 'Calle Mayor 1', '600111222', 'juan@email.com', CURRENT_TIMESTAMP),
  (2, 'María Rodríguez López', '87654321X', 'Av. Libertad 20', '650333444', 'maria@email.com', CURRENT_TIMESTAMP),
  (3, 'Carlos Ruiz Martínez', '11223344M', 'Plaza España 5', '620555666', 'carlos@email.com', CURRENT_TIMESTAMP),
  (4, 'Ana Belén Sánchez', '55667788K', 'Calle Luna 12', '670777888', 'ana@email.com', CURRENT_TIMESTAMP),
  (5, 'Diego Torres Vila', '99001122L', 'Polígono Ind. 4', '610999000', 'diego@email.com', CURRENT_TIMESTAMP);

MERGE INTO calle (via_tipo, nombre) KEY(via_tipo, nombre) VALUES 
('Calle', 'Mayor'),
('Avenida', 'de la Constitución'),
('Plaza', 'de España'),
('Paseo', 'de la Castellana'),
('Calle', 'de Alcalá');

MERGE INTO direccion (id, calle_id, nombre_lugar, numero, piso_puerta, codigo_postal, detalles) 
KEY(id) VALUES
(1, 1, 'Edificio Central', '10', '2º B', '28001', 'Portal de madera, llamar al timbre izquierdo'),
(2, 1, 'Farmacia Central', '12', 'Bajo', '28001', 'Entrada por la calle lateral'),
(3, 2, 'Torre Mirador', '102', '12', '28005', 'Entregar en conserjería'),
(4, 2, 'Residencial Sol', '5', '1º C', '28005', 'Timbre no funciona, llamar por teléfono'),
(5, 3, 'Restaurante Plaza', '1', NULL, '28010', 'Carga y descarga en la puerta'),
(6, 3, 'Teatro Principal', '8', NULL, '28010', 'Entrada de artistas'),
(7, 4, 'Sede Empresarial', '200', 'Of. 3', '28046', 'Subir por el ascensor de servicio'),
(8, 4, 'Hotel Gran Lujo', '150', NULL, '28046', 'Dejar en recepción a nombre de gerencia'),
(9, 5, 'Local Comercial', '22', 'Local 1', '28014', 'Cerca de la parada de metro'),
(10, 5, 'Biblioteca Municipal', '55', 'Bajo B', '28014', 'Zona peatonal, acceso restringido');


/*
-- 1. CREAR CABECERAS DE PEDIDO (Con lógica de teléfono/referencia)
MERGE INTO pedido (id, usuario_id, tipo_servicio, referencia_id, fecha)
KEY(id)
SELECT id, (TRUNC(RAND() * 3) + 1), tipo, 
       CASE WHEN tipo = 'DOMICILIO' THEN tel ELSE ref END, 
       fec
FROM (
    SELECT 
        x + 1 AS id, 
        (ARRAY['MESA', 'RECOGER', 'DOMICILIO'])[TRUNC(RAND() * 3) + 1] AS tipo, 
        CAST(x + 1 AS VARCHAR) AS ref,
        -- Generamos un teléfono aleatorio que empiece por 6
        CAST(CAST(600000000 + (RAND() * 99999999) AS BIGINT) AS VARCHAR) AS tel,
        DATEADD('SECOND', RAND() * 86400, DATEADD('DAY', - (x / 5), CURRENT_TIMESTAMP)) AS fec
    FROM SYSTEM_RANGE(0, 5474)
);

-- 2. CREAR DETALLES (3 a 6 productos por pedido)
MERGE INTO pedido_detalle (pedido_id, producto_id, nombre_producto, cantidad, precio_unitario, descuento)
KEY(pedido_id, producto_id)
SELECT 
    p.id, prod.id, prod.nombre, (TRUNC(RAND() * 2) + 1), prod.precio, 0.00
FROM pedido p
INNER JOIN (
    SELECT id, nombre, precio, ROW_NUMBER() OVER (ORDER BY RAND()) as rn 
    FROM producto
) prod ON prod.rn <= (TRUNC(RAND() * 4) + 3);

-- 3. CREAR VENTAS (Heredando la fecha del pedido)
MERGE INTO venta (pedido_id, n_ticket, monto_total_bruto, monto_descuento, iva, fecha_emision)
KEY(pedido_id)
SELECT 
    pd.pedido_id, CAST(pd.pedido_id AS VARCHAR), SUM(pd.subtotal), 0.00, 10.00, p.fecha
FROM pedido_detalle pd
JOIN pedido p ON pd.pedido_id = p.id
GROUP BY pd.pedido_id, p.fecha;

-- 4. CREAR TRANSACCIONES
MERGE INTO transaccion (venta_id, pago_efectivo, pago_tarjeta, pago_otro, referencia, fecha)
KEY(venta_id)
SELECT 
    v.id, efe, (v.monto_total - efe), 0.00, 
    CASE WHEN efe = 0 THEN 'TARJETA' WHEN efe = v.monto_total THEN 'EFECTIVO' ELSE 'MIXTO' END,
    v.fecha_emision
FROM (
    SELECT id, monto_total, fecha_emision,
        CASE WHEN RAND() < 0.5 THEN 0.00 WHEN RAND() < 0.8 THEN monto_total ELSE ROUND(RAND() * monto_total, 2) END AS efe
    FROM venta
) v;
*/