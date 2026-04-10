package com.tpvrestaurante.tpv.modules.transaccion;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/transacciones")
public class TransaccionController {

    private final TransaccionService transaccionService;

    public TransaccionController(TransaccionService ts) {
        this.transaccionService = ts;
    }

    @GetMapping("/{id}")
    public TransaccionDto getById(@PathVariable Long id) {
        return transaccionService.findById(id);
    }

    @GetMapping
    public List<TransaccionDto> getAll() {
        return transaccionService.findAll();
    }

    @PostMapping
    public TransaccionDto save(@RequestBody TransaccionDto dto) {
        return transaccionService.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        transaccionService.delete(id);
    }
}
