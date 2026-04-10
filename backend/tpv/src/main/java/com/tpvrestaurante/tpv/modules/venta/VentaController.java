package com.tpvrestaurante.tpv.modules.venta;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/ventas")
public class VentaController {

    private final VentaService ventaService;

    public VentaController(VentaService vs) {
        this.ventaService = vs;
    }

    @GetMapping("/{id}")
    public VentaDto getById(@PathVariable Long id) {
        return ventaService.findById(id);
    }

    @GetMapping
    public List<VentaDto> getAll() {
        return ventaService.findAll();
    }

    @PostMapping
    public VentaDto save(@RequestBody VentaDto dto) {
        return ventaService.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        ventaService.delete(id);
    }
}
