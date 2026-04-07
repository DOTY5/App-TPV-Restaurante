package com.tpvrestaurante.tpv.modules.metodo;

import org.springframework.stereotype.Component;

@Component
public class MetodoMapper {
    public MetodoDto toDto(MetodoEntity entity) {
        if (entity == null) return null;
        MetodoDto dto = new MetodoDto();
        dto.setId(entity.getId());
        dto.setNombre(entity.getNombre());
        return dto;
    }
    public MetodoEntity toEntity(MetodoDto dto) {
        if (dto == null) return null;
        MetodoEntity entity = new MetodoEntity();
        entity.setId(dto.getId());
        entity.setNombre(dto.getNombre());
        return entity;
    }
}
