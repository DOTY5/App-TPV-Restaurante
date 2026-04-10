package com.tpvrestaurante.tpv.modules.calle;

import org.springframework.stereotype.Component;

@Component
public class CalleMapper {
    public CalleDto toDto(CalleEntity entity) {
        if (entity == null) return null;
        CalleDto dto = new CalleDto();
        dto.setId(entity.getId());
        dto.setViaTipo(entity.getViaTipo());
        dto.setNombre(entity.getNombre());
        return dto;
    }

    public CalleEntity toEntity(CalleDto dto) {
        if (dto == null) return null;
        CalleEntity entity = new CalleEntity();
        entity.setId(dto.getId());
        entity.setViaTipo(dto.getViaTipo());
        entity.setNombre(dto.getNombre());
        return entity;
    }
}
