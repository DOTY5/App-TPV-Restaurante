package com.tpvrestaurante.tpv.modules.recoger;

import org.springframework.stereotype.Component;

@Component
public class RecogerMapper {
    public RecogerDto toDto(RecogerEntity entity) {
        if (entity == null) return null;
        RecogerDto dto = new RecogerDto();
        dto.setId(entity.getId());
        dto.setnTicket(entity.getnTicket());
        dto.setNombre(entity.getNombre());
        dto.setHoraRecogida(entity.getHoraRecogida());
        return dto;
    }

    public RecogerEntity toEntity(RecogerDto dto) {
        if (dto == null) return null;
        RecogerEntity entity = new RecogerEntity();
        entity.setId(dto.getId());
        entity.setnTicket(dto.getnTicket());
        entity.setNombre(dto.getNombre());
        return entity;
    }
}
