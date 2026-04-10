package com.tpvrestaurante.tpv.modules.detalle;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DetalleRepository extends JpaRepository<DetalleEntity, Long> {
    List<DetalleEntity> findByPedidoId(Long pedidoId);
}
