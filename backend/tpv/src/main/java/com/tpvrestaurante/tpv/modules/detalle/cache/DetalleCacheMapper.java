package com.tpvrestaurante.tpv.modules.detalle.cache;

import java.math.BigDecimal;
import org.springframework.stereotype.Component;

@Component
public class DetalleCacheMapper {

    public DetalleCacheDto toDto(DetalleCacheEntity entity) {
        if (entity == null) return null;
        DetalleCacheDto dto = new DetalleCacheDto();
        dto.setReferenciaId(entity.getReferenciaId());
        dto.setTipoServicio(entity.getTipoServicio());
        dto.setProductoId(entity.getProductoId());
        dto.setCodigo(entity.getCodigo());
        dto.setNombreProducto(entity.getNombreProducto());
        dto.setCantidad(entity.getCantidad());
        dto.setPrecioUnitario(entity.getPrecioUnitario());
        dto.setDescuento(entity.getDescuento());
        dto.setSubtotal(entity.getSubtotal());
        return dto;
    }

    public DetalleCacheEntity toEntity(DetalleCacheDto dto) {
        if (dto == null) return null;
        DetalleCacheEntity entity = new DetalleCacheEntity();
        entity.setReferenciaId(dto.getReferenciaId());
        entity.setTipoServicio(dto.getTipoServicio());
        entity.setProductoId(dto.getProductoId());
        entity.setCodigo(dto.getCodigo());
        entity.setNombreProducto(dto.getNombreProducto());
        entity.setCantidad(dto.getCantidad());
        entity.setPrecioUnitario(dto.getPrecioUnitario());
        entity.setDescuento(dto.getDescuento() != null ? dto.getDescuento() : BigDecimal.ZERO);
        return entity;
    }
}
