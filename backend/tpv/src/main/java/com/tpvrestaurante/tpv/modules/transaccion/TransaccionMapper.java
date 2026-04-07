package com.tpvrestaurante.tpv.modules.transaccion;

import org.springframework.stereotype.Component;

@Component
public class TransaccionMapper {
    public TransaccionDto toDto(TransaccionEntity entity) {
        if (entity == null) return null;
        TransaccionDto dto = new TransaccionDto();
        dto.setId(entity.getId());
        dto.setMonto(entity.getMonto());
        dto.setReferencia(entity.getReferencia());
        if (entity.getVenta() != null) dto.setVentaId(entity.getVenta().getId());
        if (entity.getMetodoPago() != null) dto.setMetodoPagoId(entity.getMetodoPago().getId());
        return dto;
    }

    public TransaccionEntity toEntity(TransaccionDto dto) {
        if (dto == null) return null;
        TransaccionEntity entity = new TransaccionEntity();
        entity.setId(dto.getId());
        entity.setMonto(dto.getMonto());
        entity.setReferencia(dto.getReferencia());
        return entity;
    }
}