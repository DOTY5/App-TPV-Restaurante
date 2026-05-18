package com.tpvrestaurante.tpv.modules.domicilio.cache;

import com.tpvrestaurante.tpv.modules.direccion.DireccionEntity;
import org.springframework.stereotype.Component;

@Component
public class DomicilioCacheMapper {
    public DomicilioCacheDto toDto(DomicilioCacheEntity entity) {
        if (entity == null) return null;
        DomicilioCacheDto dto = new DomicilioCacheDto();
        dto.setTelefono(entity.getTelefono());
        if (entity.getDireccion() != null) dto.setDireccionId(entity.getDireccion().getId());
        dto.setHoraDeseada(entity.getHoraDeseada());
        dto.setDetalles(entity.getDetalles());
        dto.setPedidoId(entity.getPedidoId());
        dto.setVentaId(entity.getVentaId());
        return dto;
    }

    public DomicilioCacheEntity toEntity(DomicilioCacheDto dto) {
        if (dto == null) return null;
        DomicilioCacheEntity entity = new DomicilioCacheEntity();
        entity.setTelefono(dto.getTelefono());
        
        if (dto.getDireccionId() != null && dto.getDireccionId() > 0) {
            DireccionEntity dir = new DireccionEntity();
            dir.setId(dto.getDireccionId());
            entity.setDireccion(dir);
        } else entity.setDireccion(null);

        entity.setHoraDeseada(dto.getHoraDeseada());
        entity.setDetalles(dto.getDetalles());
        entity.setPedidoId(dto.getPedidoId());
        entity.setVentaId(dto.getVentaId());
        return entity;
    }
}
