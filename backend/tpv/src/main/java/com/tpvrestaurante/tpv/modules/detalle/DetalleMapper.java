package com.tpvrestaurante.tpv.modules.detalle;

import com.tpvrestaurante.tpv.modules.pedido.PedidoEntity;
import com.tpvrestaurante.tpv.modules.producto.ProductoEntity;
import org.springframework.stereotype.Component;

@Component
public class DetalleMapper {

    public DetalleDto toDto(DetalleEntity entity) {
        if (entity == null) return null;
        DetalleDto dto = new DetalleDto();
        dto.setId(entity.getId());
        if (entity.getPedido() != null) dto.setPedidoId(entity.getPedido().getId());
        if (entity.getProducto() != null) dto.setProductoId(entity.getProducto().getId());
        dto.setCantidad(entity.getCantidad());
        dto.setPrecioUnitario(entity.getPrecioUnitario());
        dto.setSubtotal(entity.getSubtotal());
        return dto;
    }

    public DetalleEntity toEntity(DetalleDto dto) {
        if (dto == null) return null;
        DetalleEntity entity = new DetalleEntity();
        entity.setId(dto.getId());
        entity.setCantidad(dto.getCantidad());
        entity.setPrecioUnitario(dto.getPrecioUnitario());

        PedidoEntity pedido = new PedidoEntity();
        pedido.setId(dto.getPedidoId());
        entity.setPedido(pedido);

        ProductoEntity producto = new ProductoEntity();
        producto.setId(dto.getProductoId());
        entity.setProducto(producto);

        return entity;
    }
}
