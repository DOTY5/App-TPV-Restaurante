package com.tpvrestaurante.tpv.modules.categoria;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/categorias")
public class CategoriaController {

    private final CategoriaService categoriaService;

    public CategoriaController(CategoriaService cs) {
        this.categoriaService = cs;
    }

    @GetMapping("/{id}")
    public CategoriaDto getById(@PathVariable Integer id) {
        return categoriaService.findById(id);
    }

    @GetMapping
    public List<CategoriaDto> getAll() {
        return categoriaService.findAll();
    }

    @PostMapping
    public CategoriaDto save(@RequestBody CategoriaDto dto) {
        return categoriaService.save(dto);
    }
}
