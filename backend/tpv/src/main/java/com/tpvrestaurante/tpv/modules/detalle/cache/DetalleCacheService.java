package com.tpvrestaurante.tpv.modules.detalle.cache;

import java.util.List;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class DetalleCacheService {
    private final DetalleCacheRepository repository;
    private final DetalleCacheMapper mapper;

    public DetalleCacheService(DetalleCacheRepository r, DetalleCacheMapper m) {
        this.repository = r;
        this.mapper = m;
    }

    public List<DetalleCacheDto> findByReferenciaId(String referenciaId) {
        return repository.findByReferenciaId(referenciaId).stream()
            .map(mapper::toDto)
            .collect(Collectors.toList());
    }

    public DetalleCacheDto save(DetalleCacheDto dto) {
        // Buscamos si el producto ya está en la comanda para sumar cantidad
        return repository.findByReferenciaIdAndProductoId(dto.getReferenciaId(), dto.getProductoId())
            .map(entity -> {
                entity.setCantidad(entity.getCantidad() + dto.getCantidad());
                return mapper.toDto(repository.save(entity));
            })
            .orElseGet(() -> mapper.toDto(repository.save(mapper.toEntity(dto))));
    }

    public void delete(String referenciaId, Integer productoId) {
        repository.findByReferenciaIdAndProductoId(referenciaId, productoId)
            .ifPresent(repository::delete);
    }

    public void deleteByReferenciaId(String referenciaId) {
        repository.deleteByReferenciaId(referenciaId);
    }
}
