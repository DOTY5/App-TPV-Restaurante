package com.tpvrestaurante.tpv.modules.recoger.cache;

import org.springframework.stereotype.Component;

@Component
public class RecogerCacheMapper {
    public RecogerCacheDto toDto(RecogerCacheEntity entity) {
        if (entity == null) return null;
        RecogerCacheDto dto = new RecogerCacheDto();
        dto.setnTicket(entity.getnTicket());
        dto.setNombre(entity.getNombre());
        dto.setHoraRecogida(entity.getHoraRecogida());
        dto.setPedidoId(entity.getPedidoId());
        dto.setVentaId(entity.getVentaId());
        return dto;
    }

    public RecogerCacheEntity toEntity(RecogerCacheDto dto) {
        if (dto == null) return null;
        RecogerCacheEntity entity = new RecogerCacheEntity();
        entity.setnTicket(dto.getnTicket());
        entity.setNombre(dto.getNombre());
        entity.setHoraRecogida(dto.getHoraRecogida());
        entity.setPedidoId(dto.getPedidoId());
        entity.setVentaId(dto.getVentaId());
        return entity;
    }
}
