package com.tpvrestaurante.tpv.modules.empresa;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/empresa")
public class EmpresaController {
    private final EmpresaService service;

    public EmpresaController(EmpresaService es) {
        this.service = es;
    }

    @GetMapping
    public List<EmpresaDto> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public EmpresaDto getById(@PathVariable Integer id) {
        return service.findById(id);
    }

    @PutMapping("/{id}")
    public EmpresaDto update(@PathVariable Integer id, @RequestBody EmpresaDto dto) {
        dto.setId(id);
        return service.save(dto);
    }

    @PutMapping("/{id}/activar")
    public EmpresaDto activar(@PathVariable Integer id) {
        return service.activarEmpresa(id);
    }

    @PostMapping
    public EmpresaDto save(@RequestBody EmpresaDto dto) {
        return service.save(dto);
    }
}
