package com.tpvrestaurante.tpv.modules.comer;

import org.springframework.stereotype.Component;

@Component
public class ComerMapper {
    public ComerDto toDto(ComerEntity entity) {
        if (entity == null) return null;
        ComerDto dto = new ComerDto();
        dto.setId(entity.getId());
        dto.setMesa(entity.getMesa());
        dto.setnPersonas(entity.getnPersonas());
        dto.setHoraTerminado(entity.getHoraTerminado());
        return dto;
    }

    public ComerEntity toEntity(ComerDto dto) {
        if (dto == null) return null;
        ComerEntity entity = new ComerEntity();
        entity.setId(dto.getId());
        entity.setMesa(dto.getMesa());
        entity.setnPersonas(dto.getnPersonas());
        entity.setHoraTerminado(dto.getHoraTerminado());
        return entity;
    }
}
