package com.tpvrestaurante.tpv.modules.direccion;

import org.springframework.stereotype.Component;

@Component
public class DireccionMapper {
    public DireccionDto toDto(DireccionEntity entity) {
        if (entity == null) return null;
        DireccionDto dto = new DireccionDto();
        dto.setId(entity.getId());
        if (entity.getCalle() != null) dto.setCalleId(entity.getCalle().getId());
        dto.setNombreLugar(entity.getNombreLugar());
        dto.setNumero(entity.getNumero());
        dto.setPisoPuerta(entity.getPisoPuerta());
        dto.setCodigoPostal(entity.getCodigoPostal());
        return dto;
    }

    public DireccionEntity toEntity(DireccionDto dto) {
        if (dto == null) return null;
        DireccionEntity entity = new DireccionEntity();
        entity.setId(dto.getId());
        entity.setNombreLugar(dto.getNombreLugar());
        entity.setNumero(dto.getNumero());
        entity.setPisoPuerta(dto.getPisoPuerta());
        entity.setCodigoPostal(dto.getCodigoPostal());
        return entity;
    }
}
