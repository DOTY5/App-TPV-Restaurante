package com.tpvrestaurante.tpv.modules.detalle.cache;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.tpvrestaurante.tpv.common.base.TipoServicio;

@Service
@Transactional
public class DetalleCacheService {
    private final DetalleCacheRepository repository;
    private final DetalleCacheMapper mapper;

    public DetalleCacheService(DetalleCacheRepository r, DetalleCacheMapper m) {
        this.repository = r;
        this.mapper = m;
    }

    public List<DetalleCacheDto> findByReferenciaIdYTipo(String ref, TipoServicio tipo) {
        return repository.findByReferenciaIdAndTipoServicioOrderByCreatedAtAsc(ref, tipo).stream()
            .map(mapper::toDto)
            .collect(Collectors.toList());
    }

    public DetalleCacheDto save(DetalleCacheDto dto) {
        BigDecimal precioNormalizado = dto.getPrecioUnitario().stripTrailingZeros();
        
        // Creamos el ID con el nuevo campo tipoServicio
        DetalleCacheId id = new DetalleCacheId(
            dto.getReferenciaId(), 
            dto.getTipoServicio(), 
            dto.getProductoId(), 
            precioNormalizado
        );

        return repository.findById(id)
            .map(entity -> {
                entity.setCantidad(entity.getCantidad() + dto.getCantidad());
                return mapper.toDto(repository.save(entity));
            })
            .orElseGet(() -> {
                DetalleCacheEntity nuevaEntity = mapper.toEntity(dto);
                nuevaEntity.setPrecioUnitario(precioNormalizado);
                return mapper.toDto(repository.save(nuevaEntity));
            });
    }

    public void deleteSpecific(String ref, TipoServicio tipo, Integer prodId, BigDecimal precio) {
        repository.deleteSpecific(ref, tipo, prodId, precio);
    }

    public void deleteByReferenciaIdYTipo(String ref, TipoServicio tipo) {
        repository.deleteByReferenciaIdAndTipoServicio(ref, tipo);
    }
}
