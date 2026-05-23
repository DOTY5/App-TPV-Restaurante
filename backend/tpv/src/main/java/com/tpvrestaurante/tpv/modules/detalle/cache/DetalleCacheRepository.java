package com.tpvrestaurante.tpv.modules.detalle.cache;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.tpvrestaurante.tpv.common.base.TipoServicio;

import jakarta.transaction.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface DetalleCacheRepository extends JpaRepository<DetalleCacheEntity, DetalleCacheId> {
    
    List<DetalleCacheEntity> findByReferenciaIdAndTipoServicioOrderByCreatedAtAsc(String referenciaId, TipoServicio tipo);

    @Query("SELECT d FROM DetalleCacheEntity d WHERE d.referenciaId = :ref AND d.tipoServicio = :tipo AND d.productoId = :prod AND d.precioUnitario = :pre")
    Optional<DetalleCacheEntity> findSpecific(String ref, TipoServicio tipo, Integer prod, BigDecimal pre);

    @Modifying
    @Transactional
    void deleteByReferenciaIdAndTipoServicio(String referenciaId, TipoServicio tipoServicio);

    @Modifying
    @Transactional
    @Query("DELETE FROM DetalleCacheEntity d WHERE d.referenciaId = :ref AND d.tipoServicio = :tipo AND d.productoId = :prod AND d.precioUnitario = :pre")
    void deleteSpecific(String ref, TipoServicio tipo, Integer prod, BigDecimal pre);

    @Query("SELECT d FROM DetalleCacheEntity d WHERE d.referenciaId = :ref AND d.tipoServicio = :tipo ORDER BY d.createdAt ASC")
    List<DetalleCacheEntity> findDetallesCompletos(String ref, TipoServicio tipo);

    @Modifying
    @Transactional
    @Query(value = """
        INSERT INTO pedido_detalle (pedido_id, producto_id, nombre_producto, cantidad, precio_unitario, descuento)
        SELECT :pedidoId, producto_id, nombre_producto, cantidad, precio_unitario, descuento
        FROM pedido_detalle_cache
        WHERE referencia_id = :ref AND tipo_servicio = :tipo
        """, nativeQuery = true)
    void transferirCacheAPedidoReal(
        @Param("ref") String ref, 
        @Param("tipo") String tipo,
        @Param("pedidoId") Long pedidoId
    );

    @Modifying
    @Query(value = "INSERT INTO pedido_detalle_cache (referencia_id, tipo_servicio, producto_id, cantidad) " +
                   "VALUES (:referenciaId, :tipoServicio, :productoId, :cantidad)", nativeQuery = true)
    void meterDetalleItem(@Param("referenciaId") String referenciaId, 
                          @Param("tipoServicio") String tipoServicio, 
                          @Param("productoId") Long productoId, 
                          @Param("cantidad") Integer cantidad);

}
