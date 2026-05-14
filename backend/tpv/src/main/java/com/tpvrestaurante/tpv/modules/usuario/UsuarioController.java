package com.tpvrestaurante.tpv.modules.usuario;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.tpvrestaurante.tpv.common.validation.usuario.ValidacionRequest;
import com.tpvrestaurante.tpv.common.validation.usuario.ValidacionResponse;

import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {
    private final UsuarioService service;

    public UsuarioController(UsuarioService us) {
        this.service = us;
    }

    @GetMapping
    public List<UsuarioDto> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
        public UsuarioDto getById(@PathVariable Integer id) {
        return service.findById(id);
    }

    @PutMapping("/{id}")
    public UsuarioDto update(@PathVariable Integer id, @RequestBody UsuarioDto dto) {
        dto.setId(id);
        return service.save(dto);
    }

    @PutMapping("/{id}/activar")
    public UsuarioDto activar(@PathVariable Integer id) {
        return service.activarUsuario(id);
    }

    @PostMapping
    public UsuarioDto save(@RequestBody UsuarioDto dto) {
        return service.save(dto);
    }

    @PostMapping("/validar-contrasena")
    public ResponseEntity<ValidacionResponse> validarActivo(@RequestBody ValidacionRequest request) {
        boolean esValido = service.validarContrasena(request.contrasena());
        return ResponseEntity.ok(new ValidacionResponse(esValido));
    }
}
