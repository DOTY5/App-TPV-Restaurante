package com.tpvrestaurante.tpv.modules.producto;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    private final ProductoService productoService;

    public ProductoController(ProductoService ps) {
        this.productoService = ps;
    }

    @GetMapping("/{id}")
    public ProductoDto getById(@PathVariable Integer id) {
        return productoService.findById(id);
    }

    @GetMapping
    public List<ProductoDto> getAll() {
        return productoService.findAll();
    }

    @PostMapping
    public ProductoDto save(@RequestBody ProductoDto dto) {
        return productoService.save(dto);
    }
}
