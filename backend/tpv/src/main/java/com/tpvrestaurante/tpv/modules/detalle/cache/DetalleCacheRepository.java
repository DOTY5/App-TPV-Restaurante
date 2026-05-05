package com.tpvrestaurante.tpv.modules.detalle.cache;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.tpvrestaurante.tpv.modules.detalle.cache.join.PedidoDetalleCacheDTO;

import jakarta.transaction.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface DetalleCacheRepository extends JpaRepository<DetalleCacheEntity, DetalleCacheId> {
    
    List<DetalleCacheEntity> findByReferenciaId(String referenciaId);

    @Query("SELECT d FROM DetalleCacheEntity d WHERE d.referenciaId = :ref AND d.productoId = :prod AND d.precioUnitario = :pre")
    Optional<DetalleCacheEntity> findSpecific(String ref, Integer prod, BigDecimal pre);

    void deleteByReferenciaId(String referenciaId);

    @Modifying
    @Transactional
    @Query("DELETE FROM DetalleCacheEntity d WHERE d.referenciaId = :ref AND d.productoId = :prod AND d.precioUnitario = :pre")
    void deleteSpecific(String ref, Integer prod, BigDecimal pre);

    @Query(value = "SELECT * FROM vista_detalles_cache WHERE referencia_id = :ref ORDER BY created_at ASC", nativeQuery = true)
    List<PedidoDetalleCacheDTO> findDetallesCompletos(String ref);
}

