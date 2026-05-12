package com.tpvrestaurante.tpv.modules.ticket;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tickets")
public class TicketController {

    private final TicketRepository repo;
    private final TicketMapper mapper;

    public TicketController(TicketRepository tr, TicketMapper tm) {
        this.repo = tr;
        this.mapper = tm;
    }

    @GetMapping("/{nTicket}")
    public Map<String, Object> getTicket(@PathVariable String nTicket) {
        List<TicketImpresionDTO> filas = repo.findTicketByNumero(nTicket);
        return mapper.toTicketResponse(filas);
    }

    @GetMapping("/pedido/{pedidoId}")
    public Map<String, Object> getTicketByPedido(@PathVariable Long pedidoId) {
        List<TicketImpresionDTO> filas = repo.findTicketByPedidoId(pedidoId);
        return mapper.toTicketResponse(filas);
    }
}
