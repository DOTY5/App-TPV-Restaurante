package com.tpvrestaurante.tpv.modules.domicilio.cache;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/domicilio-cache")
public class DomicilioCacheController {
    private final DomicilioCacheService service;

    public DomicilioCacheController(DomicilioCacheService service) {
        this.service = service;
    }

    @GetMapping
    public List<DomicilioCacheDto> getAll() {
        return service.findAll();
    }

    @GetMapping("/{telefono}")
    public DomicilioCacheDto getByTelefono(@PathVariable String telefono) {
        return service.findByTelefono(telefono);
    }

    @PostMapping
    public DomicilioCacheDto save(@RequestBody DomicilioCacheDto dto) {
        return service.save(dto);
    }

    @DeleteMapping("/{telefono}")
    public void delete(@PathVariable String telefono) {
        service.delete(telefono);
    }
}
