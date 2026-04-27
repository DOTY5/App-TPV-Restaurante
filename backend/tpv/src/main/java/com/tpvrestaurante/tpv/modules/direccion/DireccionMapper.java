package com.tpvrestaurante.tpv.modules.direccion;

import org.springframework.stereotype.Component;

import com.tpvrestaurante.tpv.modules.calle.CalleEntity;

@Component
public class DireccionMapper {
    public DireccionDto toDto(DireccionEntity entity) {
        if (entity == null) return null;
        DireccionDto dto = new DireccionDto();
        dto.setId(entity.getId());
        if (entity.getCalle() != null) dto.setCalleId(entity.getCalle().getId());
        dto.setNombreLugar(entity.getNombreLugar() != null ? entity.getNombreLugar() : "");
        dto.setNumero(entity.getNumero() != null ? entity.getNumero() : "");
        dto.setPisoPuerta(entity.getPisoPuerta() != null ? entity.getPisoPuerta() : "");
        dto.setCodigoPostal(entity.getCodigoPostal() != null ? entity.getCodigoPostal() : "");
        dto.setDetalles(entity.getDetalles() != null ? entity.getDetalles() : "");
        return dto;
    }

    public DireccionEntity toEntity(DireccionDto dto) {
        if (dto == null) return null;
        DireccionEntity entity = new DireccionEntity();
        entity.setId(dto.getId());
        
        if (dto.getCalleId() != null) {
            CalleEntity calle = new CalleEntity();
            calle.setId(dto.getCalleId());
            entity.setCalle(calle);
        }

        entity.setNombreLugar(dto.getNombreLugar());
        entity.setNumero(dto.getNumero());
        entity.setPisoPuerta(dto.getPisoPuerta());
        entity.setCodigoPostal(dto.getCodigoPostal());
        entity.setDetalles(dto.getDetalles());
        return entity;
    }
}
