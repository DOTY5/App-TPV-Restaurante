package com.tpvrestaurante.tpv.modules.calle;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/calles")
public class CalleController {

    private final CalleService calleService;

    public CalleController(CalleService cs) {
        this.calleService = cs;
    }

    @GetMapping("/{id}")
    public CalleDto getById(@PathVariable Integer id) {
        return calleService.findById(id);
    }

    @GetMapping
    public List<CalleDto> getAll() {
        return calleService.findAll();
    }

    @PostMapping
    public CalleDto save(@RequestBody CalleDto dto) {
        return calleService.save(dto);
    }
}
