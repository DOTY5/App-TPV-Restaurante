package com.tpvrestaurante.tpv.modules.usuario;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class UsuarioService {
    private final UsuarioRepository usuarioRepo;
    private final UsuarioMapper usuarioMapper;

    public UsuarioService(UsuarioRepository ur, UsuarioMapper um) {
        this.usuarioRepo = ur;
        this.usuarioMapper = um;
    }

    public List<UsuarioDto> findAll() {
        return usuarioRepo.findAll().stream()
                .map(usuarioMapper::toDto)
                .collect(Collectors.toList());
    }

    public UsuarioDto findById(Integer id) {
    return usuarioRepo.findById(id)
            .map(usuarioMapper::toDto)
            .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
    }

    public UsuarioDto save(UsuarioDto dto) {
        UsuarioEntity entity = usuarioMapper.toEntity(dto);
        return usuarioMapper.toDto(usuarioRepo.save(entity));
    }
}
