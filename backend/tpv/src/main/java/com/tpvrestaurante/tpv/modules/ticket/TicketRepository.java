package com.tpvrestaurante.tpv.modules.ticket;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.tpvrestaurante.tpv.modules.venta.VentaEntity;

import java.util.List;

@Repository
public interface TicketRepository extends JpaRepository<VentaEntity, Long> {

    @Query(value = "SELECT * FROM vista_ticket WHERE n_ticket = :nTicket", nativeQuery = true)
    List<TicketImpresionDTO> findTicketByNumero(@Param("nTicket") String nTicket);

    @Query(value = "SELECT * FROM vista_ticket WHERE pedido_id = :pedidoId", nativeQuery = true)
    List<TicketImpresionDTO> findTicketByPedidoId(@Param("pedidoId") Long pedidoId);
}
