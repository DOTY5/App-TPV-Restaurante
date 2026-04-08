/*-- 1. Categorías y Calles
INSERT INTO categoria (nombre) VALUES ('Electrónica'), ('Alimentos');
INSERT INTO calle (via_tipo, nombre) VALUES ('Calle', 'Mayor'), ('Avenida', 'Libertad');

-- 2. Productos
INSERT INTO producto (nombre, precio, categoria_id) VALUES ('Mouse Gamer', 22.00, 1);
INSERT INTO producto (nombre, precio, categoria_id) VALUES ('Monitor 4K', 330.00, 1);
INSERT INTO producto (nombre, precio, categoria_id) VALUES ('Pan Artesanal', 1.10, 2);

-- 3. Clientes y Direcciones
INSERT INTO cliente (nombre, telefono, factura) VALUES ('Juan Pérez', '600123456', 'FACT-001');
INSERT INTO direccion (calle_id, nombre_lugar, numero) VALUES (1, 'Casa Juan', '10A');
INSERT INTO cliente_direccion (cliente_id, direccion_id) VALUES (1, 1);

-- 4. Venta (Probando cálculos automáticos)
-- El monto_total es 352.00. 
-- H2 calculará solo el monto_subtotal (320.00) y monto_impuesto (32.00)
INSERT INTO venta (cliente_id, numero_ticket, monto_total) VALUES (1, 'TICKET-0001', 352.00);

-- 5. Detalle de Venta
-- Insertamos 1 Monitor (330.00) y 1 Mouse (22.00)
-- H2 calculará automáticamente la columna 'subtotal'
INSERT INTO venta_detalle (venta_id, producto_id, cantidad, precio_unitario) VALUES (1, 2, 1, 330.00);
INSERT INTO venta_detalle (venta_id, producto_id, cantidad, precio_unitario) VALUES (1, 1, 1, 22.00);

-- 6. Transacción (Pago Mixto)
-- Pagamos 52.00 en efectivo y 300.00 con tarjeta.
-- H2 calculará automáticamente monto_total_pagado = 352.00
INSERT INTO transaccion (venta_id, pago_efectivo, pago_tarjeta, referencia) 
VALUES (1, 52.00, 300.00, 'REF-PAY-01');
*/