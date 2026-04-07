package com.tpvrestaurante.tpv.modules.cliente;

import org.springframework.stereotype.Component;

@Component
public class ClienteMapper {
    public ClienteDto toDto(ClienteEntity entity) {
        if (entity == null) return null;
        ClienteDto dto = new ClienteDto();
        dto.setId(entity.getId());
        dto.setNombre(entity.getNombre());
        dto.setTelefono(entity.getTelefono());
        dto.setFactura(entity.getFactura());
        dto.setRegistro(entity.getRegistro());
        return dto;
    }

    public ClienteEntity toEntity(ClienteDto dto) {
        if (dto == null) return null;
        ClienteEntity entity = new ClienteEntity();
        entity.setId(dto.getId());
        entity.setNombre(dto.getNombre());
        entity.setTelefono(dto.getTelefono());
        entity.setFactura(dto.getFactura());
        return entity;
    }
}
