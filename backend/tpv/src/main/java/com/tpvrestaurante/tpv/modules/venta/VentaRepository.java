package com.tpvrestaurante.tpv.modules.venta;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.tpvrestaurante.tpv.modules.venta.historial.VentaHistorialDto;

@Repository
public interface VentaRepository extends JpaRepository<VentaEntity, Long> {
    @Query(value = """
        SELECT 
            v.id, v.numero_ticket, v.monto_total, v.fecha_emision,
            p.referencia_id, p.tipo_servicio,
            t.pago_efectivo, t.pago_tarjeta, t.pago_otro, t.monto_total_pagado
        FROM venta v
        JOIN pedido p ON v.pedido_id = p.id
        LEFT JOIN transaccion t ON v.id = t.venta_id
        ORDER BY v.fecha_emision DESC
        """, nativeQuery = true)
    List<VentaHistorialDto> findHistorialCompleto();

}

