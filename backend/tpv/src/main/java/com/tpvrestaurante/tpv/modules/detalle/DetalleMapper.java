package com.tpvrestaurante.tpv.modules.detalle;

import com.tpvrestaurante.tpv.modules.pedido.PedidoEntity;
import com.tpvrestaurante.tpv.modules.producto.ProductoEntity;

import java.math.BigDecimal;

import org.springframework.stereotype.Component;

@Component
public class DetalleMapper {

    public DetalleDto toDto(DetalleEntity entity) {
        if (entity == null) return null;
        DetalleDto dto = new DetalleDto();
        dto.setId(entity.getId());
        dto.setPedidoId(entity.getPedido() != null ? entity.getPedido().getId() : null);
        dto.setProductoId(entity.getProducto() != null ? entity.getProducto().getId() : null);
        dto.setNombreProducto(entity.getNombreProducto());
        dto.setCantidad(entity.getCantidad());
        dto.setPrecioUnitario(entity.getPrecioUnitario());
        dto.setDescuento(entity.getDescuento());
        dto.setSubtotal(entity.getSubtotal());
        return dto;
    }

    public DetalleEntity toEntity(DetalleDto dto) {
        if (dto == null) return null;
        DetalleEntity entity = new DetalleEntity();
        entity.setId(dto.getId());
        entity.setCantidad(dto.getCantidad());
        entity.setPrecioUnitario(dto.getPrecioUnitario());
        entity.setNombreProducto(dto.getNombreProducto());
        entity.setDescuento(dto.getDescuento() != null ? dto.getDescuento() : BigDecimal.ZERO);

        if (dto.getPedidoId() != null) {
            PedidoEntity pedido = new PedidoEntity();
            pedido.setId(dto.getPedidoId());
            entity.setPedido(pedido);
        }

        if (dto.getProductoId() != null) {
            ProductoEntity producto = new ProductoEntity();
            producto.setId(dto.getProductoId());
            entity.setProducto(producto);
        }

        return entity;
    }
}
