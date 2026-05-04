package com.tpvrestaurante.tpv.modules.comer.cache;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/comer-cache")
public class ComerCacheController {
    private final ComerCacheService service;

    public ComerCacheController(ComerCacheService s) {
        this.service = s;
    }

    @GetMapping
    public List<ComerCacheDto> getAll() {
        return service.findAll();
    }

    @GetMapping("/{mesa}")
    public ComerCacheDto getByMesa(@PathVariable Integer mesa) {
        return service.findByMesa(mesa);
    }

    @PostMapping
    public ComerCacheDto upsert(@RequestBody ComerCacheDto dto) {
        return service.save(dto);
    }

    @DeleteMapping("/{mesa}")
    public void delete(@PathVariable Integer mesa) {
        service.delete(mesa);
    }
}
