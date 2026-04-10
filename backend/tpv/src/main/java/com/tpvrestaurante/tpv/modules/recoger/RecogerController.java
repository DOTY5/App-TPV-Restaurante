package com.tpvrestaurante.tpv.modules.recoger;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/recoger")
public class RecogerController {
    private final RecogerService service;

    public RecogerController(RecogerService service) {
        this.service = service;
    }

    @GetMapping
    public List<RecogerDto> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public RecogerDto getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public RecogerDto create(@RequestBody RecogerDto dto) {
        return service.save(dto);
    }
}
