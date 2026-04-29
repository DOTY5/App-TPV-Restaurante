package com.tpvrestaurante.tpv.modules.reserva;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reservas")
public class ReservaController {
    private final ReservaService service;

    public ReservaController(ReservaService s) {
        this.service = s;
    }

    @GetMapping
    public List<ReservaDto> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ReservaDto getById(@PathVariable Integer id) {
        return service.findById(id);
    }

    @PostMapping
    public ReservaDto create(@RequestBody ReservaDto dto) {
        return service.save(dto);
    }

    @PutMapping("/{id}")
    public ReservaDto update(@PathVariable Integer id, @RequestBody ReservaDto dto) {
        dto.setId(id);
        return service.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }
}
