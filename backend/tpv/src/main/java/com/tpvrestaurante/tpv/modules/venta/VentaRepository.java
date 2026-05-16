package com.tpvrestaurante.tpv.modules.venta;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.tpvrestaurante.tpv.modules.venta.historial.VentaEstadisticasDto;
import com.tpvrestaurante.tpv.modules.venta.historial.VentaHistorialDto;
import com.tpvrestaurante.tpv.modules.venta.historial.VentaResumenMensualDto;

@Repository
public interface VentaRepository extends JpaRepository<VentaEntity, Long> {
    @Query(value = "SELECT * FROM vista_historial_ventas ORDER BY fecha_emision ASC", nativeQuery = true)
    List<VentaHistorialDto> findHistorialCompleto();

    @Query(value = "SELECT * FROM vista_historial_ventas WHERE fecha_emision BETWEEN :inicio AND :fin ORDER BY fecha_emision ASC", nativeQuery = true)
    List<VentaHistorialDto> findHistorialPorRango(@Param("inicio") LocalDateTime inicio, @Param("fin") LocalDateTime fin);

    @Query(value = "SELECT * FROM vista_resumen_mensual ORDER BY anio ASC, mes_num ASC", nativeQuery = true)
    List<VentaResumenMensualDto> findHistorialAgrupado();

    @Query("SELECT COUNT(v) as totalPedidos, " +
        "SUM(v.montoTotal) as montoAcumulado, " +
        "MAX(v.fechaEmision) as ultimoPedido " +
        "FROM VentaEntity v WHERE v.pedido.referenciaId = :ref")
    VentaEstadisticasDto getEstadisticasPorReferencia(@Param("ref") String ref);

    Optional<VentaEntity> findByPedidoId(Long pedidoId);
}
