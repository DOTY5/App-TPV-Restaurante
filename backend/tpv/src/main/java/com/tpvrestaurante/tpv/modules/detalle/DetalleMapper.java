package com.tpvrestaurante.tpv.modules.detalle;

import org.springframework.stereotype.Component;

@Component
public class DetalleMapper {
    public DetalleDto toDto(DetalleEntity entity) {
        if (entity == null) return null;
        DetalleDto dto = new DetalleDto();
        dto.setId(entity.getId());
        dto.setCantidad(entity.getCantidad());
        dto.setPrecioUnitario(entity.getPrecioUnitario());
        dto.setSubtotal(entity.getSubtotal());
        if (entity.getProducto() != null) dto.setProductoId(entity.getProducto().getId());
        if (entity.getVenta() != null) dto.setVentaId(entity.getVenta().getId());
        return dto;
    }

    public DetalleEntity toEntity(DetalleDto dto) {
        if (dto == null) return null;
        DetalleEntity entity = new DetalleEntity();
        entity.setId(dto.getId());
        entity.setCantidad(dto.getCantidad());
        entity.setPrecioUnitario(dto.getPrecioUnitario());
        return entity;
    }
}
