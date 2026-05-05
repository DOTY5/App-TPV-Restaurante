package com.tpvrestaurante.tpv.modules.detalle.cache;

import org.springframework.web.bind.annotation.*;

import com.tpvrestaurante.tpv.modules.detalle.cache.join.PedidoDetalleCacheDTO;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/detalles-cache")
public class DetalleCacheController {
    private final DetalleCacheService service;
    private final DetalleCacheRepository repository;

    public DetalleCacheController(DetalleCacheService s, DetalleCacheRepository r) {
        this.service = s;
        this.repository = r;
    }

    @GetMapping("/referencia/{referenciaId}")
    public List<PedidoDetalleCacheDTO> getByReferencia(@PathVariable String referenciaId) {
        return repository.findDetallesCompletos(referenciaId);
    }

    @PostMapping
    public DetalleCacheDto save(@RequestBody DetalleCacheDto dto) {
        return service.save(dto);
    }

    @DeleteMapping("/{referenciaId}/{productoId}/{precio:.+}")
    public void delete(
        @PathVariable String referenciaId, 
        @PathVariable Integer productoId, 
        @PathVariable BigDecimal precio
    ) {
        service.delete(referenciaId, productoId, precio);
    }

    @DeleteMapping("/referencia/{referenciaId}")
    public void clearByReferencia(@PathVariable String referenciaId) {
        service.deleteByReferenciaId(referenciaId);
    }

}
