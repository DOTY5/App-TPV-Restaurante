package com.tpvrestaurante.tpv.modules.empresa;

import org.springframework.stereotype.Component;

@Component
public class EmpresaMapper {
    public EmpresaDto toDto(EmpresaEntity entity) {
        if (entity == null) return null;
        EmpresaDto dto = new EmpresaDto();
        dto.setId(entity.getId());
        dto.setNombre(entity.getNombre());
        dto.setNif(entity.getNif());
        dto.setDireccion(entity.getDireccion());
        dto.setTelefono(entity.getTelefono());
        dto.setEmail(entity.getEmail());
        dto.setWeb(entity.getWeb());
        dto.setLogoUrl(entity.getLogoUrl());
        dto.setIvaPorcentaje(entity.getIvaPorcentaje());
        dto.setActiva(entity.getActiva());
        return dto;
    }

    public EmpresaEntity toEntity(EmpresaDto dto) {
        if (dto == null) return null;
        EmpresaEntity entity = new EmpresaEntity();
        entity.setId(dto.getId());
        entity.setNombre(dto.getNombre());
        entity.setNif(dto.getNif());
        entity.setDireccion(dto.getDireccion());
        entity.setTelefono(dto.getTelefono());
        entity.setEmail(dto.getEmail());
        entity.setWeb(dto.getWeb());
        entity.setLogoUrl(dto.getLogoUrl());
        entity.setIvaPorcentaje(dto.getIvaPorcentaje());
        entity.setActiva(dto.getActiva());
        return entity;
    }
}
