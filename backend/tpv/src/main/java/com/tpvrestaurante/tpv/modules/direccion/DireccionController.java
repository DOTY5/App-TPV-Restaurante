package com.tpvrestaurante.tpv.modules.direccion;

import org.springframework.web.bind.annotation.*;

import com.tpvrestaurante.tpv.modules.direccion.join.DireccionCompletaDTO;

import java.util.List;

@RestController
@RequestMapping("/api/direcciones")
public class DireccionController {

    private final DireccionService direccionService;

    public DireccionController(DireccionService ds) {
        this.direccionService = ds;
    }

    @GetMapping("/{id}")
    public DireccionDto getById(@PathVariable Integer id) {
        return direccionService.findById(id);
    }

    @GetMapping("/telefono/{telefono}")
    public List<DireccionCompletaDTO> getByTelefono(@PathVariable String telefono) {
        return direccionService.findByTelefono(telefono);
    }

    @GetMapping
    public List<DireccionDto> getAll() {
        return direccionService.findAll();
    }

    @GetMapping("/completo")
    public List<DireccionCompletaDTO> getCompleto() {
        return direccionService.getDireccionCompleta();
    }

    @PostMapping
    public DireccionDto save(@RequestBody DireccionDto dto) {
        return direccionService.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        direccionService.delete(id);
    }
}
