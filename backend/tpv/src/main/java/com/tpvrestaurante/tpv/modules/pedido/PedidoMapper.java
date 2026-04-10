package com.tpvrestaurante.tpv.modules.pedido;

import com.tpvrestaurante.tpv.modules.usuario.UsuarioEntity;
import com.tpvrestaurante.tpv.modules.detalle.DetalleMapper;
import org.springframework.stereotype.Component;
import java.util.stream.Collectors;

@Component
public class PedidoMapper {

    private final DetalleMapper detalleMapper;

    public PedidoMapper(DetalleMapper detalleMapper) {
        this.detalleMapper = detalleMapper;
    }

    public PedidoDto toDto(PedidoEntity entity) {
        if (entity == null) return null;
        PedidoDto dto = new PedidoDto();
        dto.setId(entity.getId());
        if (entity.getUsuario() != null) dto.setUsuarioId(entity.getUsuario().getId());
        dto.setTipoServicio(entity.getTipoServicio().name());
        dto.setReferenciaId(entity.getReferenciaId());
        dto.setFecha(entity.getFecha());
        if (entity.getDetalles() != null) {
            dto.setDetalles(entity.getDetalles().stream()
                .map(detalleMapper::toDto)
                .collect(Collectors.toList()));
        }
        return dto;
    }

    public PedidoEntity toEntity(PedidoDto dto) {
        if (dto == null) return null;
        PedidoEntity entity = new PedidoEntity();
        entity.setId(dto.getId());
        entity.setTipoServicio(PedidoEntity.TipoServicio.valueOf(dto.getTipoServicio()));
        entity.setReferenciaId(dto.getReferenciaId());
        
        UsuarioEntity usuario = new UsuarioEntity();
        usuario.setId(dto.getUsuarioId());
        entity.setUsuario(usuario);

        if (dto.getDetalles() != null) {
            entity.setDetalles(dto.getDetalles().stream()
                .map(d -> {
                    var det = detalleMapper.toEntity(d);
                    det.setPedido(entity);
                    return det;
                }).collect(Collectors.toList()));
        }
        
        return entity;
    }
}
