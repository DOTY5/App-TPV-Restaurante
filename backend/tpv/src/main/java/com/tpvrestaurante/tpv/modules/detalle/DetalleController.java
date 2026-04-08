package com.tpvrestaurante.tpv.modules.detalle;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/detalles")
public class DetalleController {

    private final DetalleService detalleService;

    public DetalleController(DetalleService ds) {
        this.detalleService = ds;
    }

    @GetMapping("/{id}")
    public DetalleDto getById(@PathVariable Integer id) {
        return detalleService.findById(id);
    }

    @GetMapping
    public List<DetalleDto> getAll() {
        return detalleService.findAll();
    }

    @PostMapping
    public DetalleDto save(@RequestBody DetalleDto dto) {
        return detalleService.save(dto);
    }
}
