package com.tpvrestaurante.tpv.modules.recoger.cache;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/recoger-cache")
public class RecogerCacheController {
    private final RecogerCacheService service;

    public RecogerCacheController(RecogerCacheService service) {
        this.service = service;
    }

    @GetMapping
    public List<RecogerCacheDto> getAll() {
        return service.findAll();
    }

    @GetMapping("/{nTicket}")
    public RecogerCacheDto getByTicket(@PathVariable Integer nTicket) {
        return service.findByTicket(nTicket);
    }

    @PostMapping
    public RecogerCacheDto save(@RequestBody RecogerCacheDto dto) {
        return service.save(dto);
    }

    @DeleteMapping("/{nTicket}")
    public void delete(@PathVariable Integer nTicket) {
        service.delete(nTicket);
    }
}
