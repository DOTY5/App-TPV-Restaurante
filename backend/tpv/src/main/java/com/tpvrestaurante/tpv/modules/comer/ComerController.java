package com.tpvrestaurante.tpv.modules.comer;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/comer")
public class ComerController {
    private final ComerService service;

    public ComerController(ComerService service) {
        this.service = service;
    }

    @GetMapping
    public List<ComerDto> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ComerDto getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public ComerDto create(@RequestBody ComerDto dto) {
        return service.save(dto);
    }
}
