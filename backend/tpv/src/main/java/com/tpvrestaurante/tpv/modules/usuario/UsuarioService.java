package com.tpvrestaurante.tpv.modules.usuario;

import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UsuarioService {
    private final UsuarioRepository repo;
    private final UsuarioMapper mapper;

    public UsuarioService(UsuarioRepository ur, UsuarioMapper um) {
        this.repo = ur;
        this.mapper = um;
    }

    public List<UsuarioDto> findAll() {
        return repo.findAll().stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());
    }

    public UsuarioDto findById(Integer id) {
    return repo.findById(id)
            .map(mapper::toDto)
            .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
    }

    @Transactional
    public UsuarioDto activarUsuario(Integer id) {
        repo.desactivarTodos();
        UsuarioEntity user = repo.findById(id).orElseThrow();
        user.setActiva(true);
        return mapper.toDto(repo.save(user));
    }


    public UsuarioDto save(UsuarioDto dto) {
        UsuarioEntity entity = mapper.toEntity(dto);
        return mapper.toDto(repo.save(entity));
    }

    public boolean validarContrasena(String contrasenaPlana) {
        Optional<UsuarioEntity> usuarioActivoOpt = repo.findByActivaTrue();
        
        if (usuarioActivoOpt.isEmpty()) throw new RuntimeException("No hay ningún usuario activo en el TPV");
        UsuarioEntity usuarioActivo = usuarioActivoOpt.get();

        return usuarioActivo.getContrasena().equals(contrasenaPlana);
    }
}
