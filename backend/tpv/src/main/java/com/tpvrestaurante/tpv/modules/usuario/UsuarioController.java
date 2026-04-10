package com.tpvrestaurante.tpv.modules.usuario;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {
    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService us) {
        this.usuarioService = us;
    }

    @GetMapping
    public List<UsuarioDto> getAll() {
        return usuarioService.findAll();
    }

    @GetMapping("/{id}")
        public UsuarioDto getById(@PathVariable Integer id) {
        return usuarioService.findById(id);
    }

    @PostMapping
    public UsuarioDto save(@RequestBody UsuarioDto dto) {
        return usuarioService.save(dto);
    }
}
