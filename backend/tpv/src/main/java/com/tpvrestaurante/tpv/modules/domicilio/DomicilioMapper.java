package com.tpvrestaurante.tpv.modules.domicilio;

import com.tpvrestaurante.tpv.modules.direccion.DireccionEntity;
import org.springframework.stereotype.Component;

@Component
public class DomicilioMapper {
    public DomicilioDto toDto(DomicilioEntity entity) {
        if (entity == null) return null;
        DomicilioDto dto = new DomicilioDto();
        dto.setId(entity.getId());
        dto.setTelefono(entity.getTelefono());
        if (entity.getDireccion() != null) dto.setDireccionId(entity.getDireccion().getId());
        dto.setHoraDeseada(entity.getHoraDeseada());
        dto.setDetalles(entity.getDetalles());
        return dto;
    }

    public DomicilioEntity toEntity(DomicilioDto dto) {
        if (dto == null) return null;
        DomicilioEntity entity = new DomicilioEntity();
        entity.setId(dto.getId());
        entity.setTelefono(dto.getTelefono());
        DireccionEntity dir = new DireccionEntity();
        dir.setId(dto.getDireccionId());
        entity.setDireccion(dir);
        entity.setHoraDeseada(dto.getHoraDeseada());
        entity.setDetalles(dto.getDetalles());
        return entity;
    }
}
