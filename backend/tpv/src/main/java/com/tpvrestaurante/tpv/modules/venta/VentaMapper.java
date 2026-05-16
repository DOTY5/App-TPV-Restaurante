package com.tpvrestaurante.tpv.modules.venta;

import com.tpvrestaurante.tpv.modules.cliente.ClienteEntity;
import com.tpvrestaurante.tpv.modules.pedido.PedidoEntity;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;

@Component
public class VentaMapper {

    public VentaDto toDto(VentaEntity entity) {
        if (entity == null) return null;
        VentaDto dto = new VentaDto();
        dto.setId(entity.getId());
        if (entity.getPedido() != null) dto.setPedidoId(entity.getPedido().getId());
        if (entity.getCliente() != null) dto.setClienteId(entity.getCliente().getId());
        
        dto.setnTicket(entity.getnTicket());
        dto.setEstado(entity.getEstado());


        dto.setMontoTotalBruto(entity.getMontoTotalBruto());
        dto.setMontoDescuento(entity.getMontoDescuento());
        dto.setIva(entity.getIva());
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
        entity.setnTicket(dto.getnTicket());
        entity.setEstado(dto.getEstado());
        entity.setMontoTotalBruto(dto.getMontoTotalBruto());
        entity.setMontoDescuento(dto.getMontoDescuento() != null ? dto.getMontoDescuento() : BigDecimal.ZERO);
        entity.setIva(dto.getIva() != null ? dto.getIva() : new BigDecimal("10.00"));

        if (dto.getPedidoId() != null) {
            PedidoEntity pedido = new PedidoEntity();
            pedido.setId(dto.getPedidoId());
            entity.setPedido(pedido);
        }
        
        if (dto.getClienteId() != null) {
            ClienteEntity cliente = new ClienteEntity();
            cliente.setId(dto.getClienteId());
            entity.setCliente(cliente);
        }
        
        return entity;
    }
}
