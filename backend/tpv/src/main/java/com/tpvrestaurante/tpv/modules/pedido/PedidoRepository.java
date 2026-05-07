package com.tpvrestaurante.tpv.modules.pedido;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.tpvrestaurante.tpv.modules.pedido.join.PedidoDetalleDTO;

// En PedidoRepository.java
import com.tpvrestaurante.tpv.common.base.TipoServicio;

@Repository
public interface PedidoRepository extends JpaRepository<PedidoEntity, Long> {
    
    List<PedidoEntity> findByTipoServicio(TipoServicio tipoServicio);

    List<PedidoEntity> findByReferenciaId(String referenciaId);
    
    @Query("SELECT SUM(pd.subtotal) FROM DetalleEntity pd WHERE pd.pedido.id = :pedidoId")
    Double getMontoTotalPedido(@Param("pedidoId") Long pedidoId);

    @Query(value = "SELECT * FROM vista_detalles_pedido WHERE pedido_id = :pedidoId", nativeQuery = true)
    List<PedidoDetalleDTO> findAllDetallesByPedidoId(@Param("pedidoId") Long pedidoId);
}
