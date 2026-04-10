package com.tpvrestaurante.tpv.modules.detalle;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/detalles")
public class DetalleController {
    private final DetalleService service;

    public DetalleController(DetalleService s) {
        this.service = s;
    }

    @GetMapping("/pedido/{pedidoId}")
    public List<DetalleDto> getByPedido(@PathVariable Long pedidoId) {
        return service.findByPedidoId(pedidoId);
    }

    @PostMapping
    public DetalleDto save(@RequestBody DetalleDto dto) {
        return service.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
