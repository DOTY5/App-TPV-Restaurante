package com.tpvrestaurante.tpv.modules.usuario;

import org.springframework.stereotype.Component;

@Component
public class UsuarioMapper {
    public UsuarioDto toDto(UsuarioEntity entity) {
        if (entity == null) return null;
        UsuarioDto dto = new UsuarioDto();
        dto.setId(entity.getId());
        dto.setNombre(entity.getNombre());
        dto.setUsuario(entity.getUsuario());
        dto.setRol(entity.getRol().name());
        dto.setActiva(entity.getActiva());
        return dto;
    }

    public UsuarioEntity toEntity(UsuarioDto dto) {
        if (dto == null) return null;
        UsuarioEntity entity = new UsuarioEntity();
        entity.setId(dto.getId());
        entity.setNombre(dto.getNombre());
        entity.setUsuario(dto.getUsuario());
        entity.setContrasena(dto.getContrasena());
        entity.setRol(UsuarioEntity.Rol.valueOf(dto.getRol()));
        entity.setActiva(dto.getActiva());
        return entity;
    }
}
