package com.tpvrestaurante.tpv.modules.reserva;

import org.springframework.stereotype.Component;

@Component
public class ReservaMapper {
    public ReservaDto toDto(ReservaEntity entity) {
        if (entity == null) return null;
        ReservaDto dto = new ReservaDto();
        dto.setId(entity.getId());
        dto.setNombre(entity.getNombre());
        dto.setTelefono(entity.getTelefono());
        dto.setFecha(entity.getFecha());
        dto.setnPersonas(entity.getnPersonas());
        dto.setDetalles(entity.getDetalles());
        dto.setEstado(entity.getEstado().name());
        return dto;
    }

    public ReservaEntity toEntity(ReservaDto dto) {
        if (dto == null) return null;
        ReservaEntity entity = new ReservaEntity();
        entity.setId(dto.getId());
        entity.setNombre(dto.getNombre());
        entity.setTelefono(dto.getTelefono());
        entity.setFecha(dto.getFecha());
        entity.setnPersonas(dto.getnPersonas());
        entity.setDetalles(dto.getDetalles());
        if (dto.getEstado() != null) {
            entity.setEstado(ReservaEntity.EstadoReserva.valueOf(dto.getEstado()));
        }
        return entity;
    }
}
