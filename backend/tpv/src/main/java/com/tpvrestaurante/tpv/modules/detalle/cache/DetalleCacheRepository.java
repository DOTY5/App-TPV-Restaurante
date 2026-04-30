package com.tpvrestaurante.tpv.modules.detalle.cache;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.tpvrestaurante.tpv.modules.detalle.cache.join.PedidoDetalleCacheDTO;

import java.util.List;
import java.util.Optional;

@Repository
public interface DetalleCacheRepository extends JpaRepository<DetalleCacheEntity, DetalleCacheEntity> {
    
    List<DetalleCacheEntity> findByReferenciaId(String referenciaId);

    Optional<DetalleCacheEntity> findByReferenciaIdAndProductoId(String referenciaId, Integer productoId);

    void deleteByReferenciaId(String referenciaId);

    @Query(value = "SELECT * FROM vista_detalles_cache WHERE referencia_id = :ref", nativeQuery = true)
    List<PedidoDetalleCacheDTO> findDetallesCompletos(String ref);

}
