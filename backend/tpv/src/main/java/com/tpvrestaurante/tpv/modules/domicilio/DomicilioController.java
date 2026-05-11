package com.tpvrestaurante.tpv.modules.domicilio;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/domicilio")
public class DomicilioController {
    private final DomicilioService service;

    public DomicilioController(DomicilioService service) {
        this.service = service;
    }

    @GetMapping
    public List<DomicilioDto> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public DomicilioDto getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @GetMapping("/frecuente/{telefono}")
    public Integer getMostUsedDireccionId(@PathVariable String telefono) {
        return service.findMostUsedDireccionId(telefono);
    }


    @PostMapping
    public DomicilioDto create(@RequestBody DomicilioDto dto) {
        return service.save(dto);
    }
}
