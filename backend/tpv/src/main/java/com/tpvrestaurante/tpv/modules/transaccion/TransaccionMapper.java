package com.tpvrestaurante.tpv.modules.transaccion;

import org.springframework.stereotype.Component;

@Component
public class TransaccionMapper {
    public TransaccionDto toDto(TransaccionEntity entity) {
        if (entity == null) return null;
        TransaccionDto dto = new TransaccionDto();
        dto.setId(entity.getId());
        dto.setPagoEfectivo(entity.getPagoEfectivo());
        dto.setPagoTarjeta(entity.getPagoTarjeta());
        dto.setPagoOtro(entity.getPagoOtro());
        dto.setMontoTotalPagado(entity.getMontoTotalPagado());
        dto.setReferencia(entity.getReferencia());
        dto.setFechaPago(entity.getFechaPago());
        if (entity.getVenta() != null) dto.setVentaId(entity.getVenta().getId());
        return dto;
    }

    public TransaccionEntity toEntity(TransaccionDto dto) {
        if (dto == null) return null;
        TransaccionEntity entity = new TransaccionEntity();
        entity.setId(dto.getId());
        entity.setPagoEfectivo(dto.getPagoEfectivo());
        entity.setPagoTarjeta(dto.getPagoTarjeta());
        entity.setPagoOtro(dto.getPagoOtro());
        entity.setReferencia(dto.getReferencia());
        return entity;
    }
}
