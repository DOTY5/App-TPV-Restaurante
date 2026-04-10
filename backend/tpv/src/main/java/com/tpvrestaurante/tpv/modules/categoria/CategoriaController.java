package com.tpvrestaurante.tpv.modules.categoria;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/categorias")
public class CategoriaController {
    private final CategoriaService service;

    public CategoriaController(CategoriaService service) {
        this.service = service;
    }

    @GetMapping
    public List<CategoriaDto> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public CategoriaDto getById(@PathVariable Short id) {
        return service.findById(id);
    }

    @PostMapping
    public CategoriaDto create(@RequestBody CategoriaDto dto) {
        return service.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Short id) {
        service.delete(id);
    }
}
