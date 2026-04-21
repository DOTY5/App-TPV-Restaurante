package com.tpvrestaurante.tpv.modules.venta;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.tpvrestaurante.tpv.modules.venta.historial.VentaHistorialDto;

@Repository
public interface VentaRepository extends JpaRepository<VentaEntity, Long> {
    @Query(value = "SELECT * FROM vista_historial_ventas ORDER BY fecha_emision ASC", nativeQuery = true)
    List<VentaHistorialDto> findHistorialCompleto();

    @Query(value = "SELECT * FROM vista_historial_ventas WHERE fecha_emision BETWEEN :inicio AND :fin ORDER BY fecha_emision ASC", nativeQuery = true)
    List<VentaHistorialDto> findHistorialPorRango(@Param("inicio") LocalDateTime inicio, @Param("fin") LocalDateTime fin);

}
