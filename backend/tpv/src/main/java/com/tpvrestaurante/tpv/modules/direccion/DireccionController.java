package com.tpvrestaurante.tpv.modules.direccion;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/direcciones")
public class DireccionController {

    private final DireccionService direccionService;

    public DireccionController(DireccionService ds) {
        this.direccionService = ds;
    }

    @GetMapping("/{id}")
    public DireccionDto getById(@PathVariable Integer id) {
        return direccionService.findById(id);
    }

    @GetMapping
    public List<DireccionDto> getAll() {
        return direccionService.findAll();
    }

    @PostMapping
    public DireccionDto save(@RequestBody DireccionDto dto) {
        return direccionService.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        direccionService.delete(id);
    }
}
