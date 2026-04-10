package com.tpvrestaurante.tpv.modules.calle;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/calles")
public class CalleController {
    private final CalleService service;

    public CalleController(CalleService service) {
        this.service = service;
    }

    @GetMapping
    public List<CalleDto> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public CalleDto getById(@PathVariable Integer id) {
        return service.findById(id);
    }

    @PostMapping
    public CalleDto create(@RequestBody CalleDto dto) {
        return service.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }
}
