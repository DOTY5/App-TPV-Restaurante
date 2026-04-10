package com.tpvrestaurante.tpv.modules.empresa;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/empresa")
public class EmpresaController {
    private final EmpresaService empresaService;

    public EmpresaController(EmpresaService es) {
        this.empresaService = es;
    }

    @GetMapping
    public List<EmpresaDto> getAll() {
        return empresaService.findAll();
    }

    @GetMapping("/{id}")
    public EmpresaDto getById(@PathVariable Integer id) {
        return empresaService.findById(id);
    }

    @PostMapping
    public EmpresaDto save(@RequestBody EmpresaDto dto) {
        return empresaService.save(dto);
    }
}
