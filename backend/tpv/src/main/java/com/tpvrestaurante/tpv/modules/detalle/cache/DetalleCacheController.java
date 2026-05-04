package com.tpvrestaurante.tpv.modules.detalle.cache;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/detalles-cache")
public class DetalleCacheController {
    private final DetalleCacheService service;

    public DetalleCacheController(DetalleCacheService s) {
        this.service = s;
    }

    @GetMapping("/referencia/{referenciaId}")
    public List<DetalleCacheDto> getByReferencia(@PathVariable String referenciaId) {
        return service.findByReferenciaId(referenciaId);
    }

    @PostMapping
    public DetalleCacheDto save(@RequestBody DetalleCacheDto dto) {
        return service.save(dto);
    }

    @DeleteMapping("/{referenciaId}/{productoId}")
    public void delete(@PathVariable String referenciaId, @PathVariable Integer productoId) {
        service.delete(referenciaId, productoId);
    }

    @DeleteMapping("/referencia/{referenciaId}")
    public void clearByReferencia(@PathVariable String referenciaId) {
        service.deleteByReferenciaId(referenciaId);
    }

}
