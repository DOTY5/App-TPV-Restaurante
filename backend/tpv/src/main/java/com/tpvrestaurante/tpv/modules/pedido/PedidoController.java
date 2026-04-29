package com.tpvrestaurante.tpv.modules.pedido;

import org.springframework.web.bind.annotation.*;

import com.tpvrestaurante.tpv.modules.pedido.join.PedidoDetalleDTO;

import java.util.List;

@RestController
@RequestMapping("/api/pedidos")
public class PedidoController {
    private final PedidoService service;

    public PedidoController(PedidoService service) {
        this.service = service;
    }

    @GetMapping
    public List<PedidoDto> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public PedidoDto getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @GetMapping("/{id}/detalles")
    public List<PedidoDetalleDTO> getDetalles(@PathVariable Long id) {
        return service.findDetallesByPedidoId(id);
    }

    @PostMapping
    public PedidoDto create(@RequestBody PedidoDto dto) {
        return service.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
