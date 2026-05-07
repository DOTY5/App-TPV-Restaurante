package com.tpvrestaurante.tpv.modules.detalle.cache;

import org.springframework.web.bind.annotation.*;

import com.tpvrestaurante.tpv.common.base.TipoServicio;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/detalles-cache")
public class DetalleCacheController {
    private final DetalleCacheService service;

    public DetalleCacheController(DetalleCacheService s) {
        this.service = s;
    }

    @GetMapping("/{tipo}/{referenciaId}")
    public List<DetalleCacheDto> getByReferencia(
        @PathVariable TipoServicio tipo, 
        @PathVariable String referenciaId
    ) {
        return service.findByReferenciaIdYTipo(referenciaId, tipo);
    }

    @PostMapping
    public DetalleCacheDto save(@RequestBody DetalleCacheDto dto) {
        return service.save(dto);
    }

    @DeleteMapping("/{tipo}/{referenciaId}/{productoId}/{precio:.+}")
    public void delete(
        @PathVariable TipoServicio tipo,
        @PathVariable String referenciaId, 
        @PathVariable Integer productoId, 
        @PathVariable BigDecimal precio
    ) {
        service.deleteSpecific(referenciaId, tipo, productoId, precio);
    }

    @DeleteMapping("/{tipo}/{referenciaId}")
    public void clearByReferencia(
        @PathVariable TipoServicio tipo, 
        @PathVariable String referenciaId
    ) {
        service.deleteByReferenciaIdYTipo(referenciaId, tipo);
    }
}
