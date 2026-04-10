package com.tpvrestaurante.tpv.modules.venta;

import org.springframework.stereotype.Component;

@Component
public class VentaMapper {
    public VentaDto toDto(VentaEntity entity) {
        if (entity == null) return null;
        VentaDto dto = new VentaDto();
        dto.setId(entity.getId());
        if (entity.getPedido() != null) dto.setPedidoId(entity.getPedido().getId());
        if (entity.getCliente() != null) dto.setClienteId(entity.getCliente().getId());
        dto.setNumeroTicket(entity.getNumeroTicket());
        dto.setMontoTotal(entity.getMontoTotal());
        dto.setMontoSubtotal(entity.getMontoSubtotal());
        dto.setMontoImpuesto(entity.getMontoImpuesto());
        dto.setFechaEmision(entity.getFechaEmision());
        return dto;
    }

    public VentaEntity toEntity(VentaDto dto) {
        if (dto == null) return null;
        VentaEntity entity = new VentaEntity();
        entity.setId(dto.getId());
        entity.setNumeroTicket(dto.getNumeroTicket());
        entity.setMontoTotal(dto.getMontoTotal());
        return entity;
    }
}
