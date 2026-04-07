package com.tpvrestaurante.tpv.modules.categoria;

import org.springframework.stereotype.Component;

@Component
public class CategoriaMapper {
    public CategoriaDto toDto(CategoriaEntity entity) {
        if (entity == null) return null;
        CategoriaDto dto = new CategoriaDto();
        dto.setId(entity.getId());
        dto.setNombre(entity.getNombre());
        return dto;
    }

    public CategoriaEntity toEntity(CategoriaDto dto) {
        if (dto == null) return null;
        CategoriaEntity entity = new CategoriaEntity();
        entity.setId(dto.getId());
        entity.setNombre(dto.getNombre());
        return entity;
    }
}