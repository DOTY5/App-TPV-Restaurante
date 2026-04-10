package com.tpvrestaurante.tpv.modules.comer.cache;

import org.springframework.stereotype.Component;

@Component
public class ComerCacheMapper {
    public ComerCacheDto toDto(ComerCacheEntity entity) {
        if (entity == null) return null;
        ComerCacheDto dto = new ComerCacheDto();
        dto.setMesa(entity.getMesa());
        dto.setnPersonas(entity.getnPersonas());
        dto.setHoraTerminado(entity.getHoraTerminado());
        return dto;
    }

    public ComerCacheEntity toEntity(ComerCacheDto dto) {
        if (dto == null) return null;
        ComerCacheEntity entity = new ComerCacheEntity();
        entity.setMesa(dto.getMesa());
        entity.setnPersonas(dto.getnPersonas());
        entity.setHoraTerminado(dto.getHoraTerminado());
        return entity;
    }
}
