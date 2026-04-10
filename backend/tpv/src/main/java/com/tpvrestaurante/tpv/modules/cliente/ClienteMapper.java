package com.tpvrestaurante.tpv.modules.cliente;

import org.springframework.stereotype.Component;

@Component
public class ClienteMapper {
    public ClienteDto toDto(ClienteEntity entity) {
        if (entity == null) return null;
        ClienteDto dto = new ClienteDto();
        dto.setId(entity.getId());
        dto.setNombreFiscal(entity.getNombreFiscal());
        dto.setNif(entity.getNif());
        dto.setDireccionFiscal(entity.getDireccionFiscal());
        dto.setTelefono(entity.getTelefono());
        dto.setEmail(entity.getEmail());
        dto.setRegistro(entity.getRegistro());
        return dto;
    }

    public ClienteEntity toEntity(ClienteDto dto) {
        if (dto == null) return null;
        ClienteEntity entity = new ClienteEntity();
        entity.setId(dto.getId());
        entity.setNombreFiscal(dto.getNombreFiscal());
        entity.setNif(dto.getNif());
        entity.setDireccionFiscal(dto.getDireccionFiscal());
        entity.setTelefono(dto.getTelefono());
        entity.setEmail(dto.getEmail());
        return entity;
    }
}
