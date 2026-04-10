package com.tpvrestaurante.tpv.modules.domicilio.cache;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DomicilioCacheService {
    private final DomicilioCacheRepository repository;
    private final DomicilioCacheMapper mapper;

    public DomicilioCacheService(DomicilioCacheRepository repository, DomicilioCacheMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    public List<DomicilioCacheDto> findAll() {
        return repository.findAll().stream().map(mapper::toDto).collect(Collectors.toList());
    }

    public DomicilioCacheDto findByTelefono(String telefono) {
        return repository.findById(telefono).map(mapper::toDto).orElseThrow(() -> new RuntimeException("Cache de domicilio no encontrada"));
    }

    public DomicilioCacheDto save(DomicilioCacheDto dto) {
        return mapper.toDto(repository.save(mapper.toEntity(dto)));
    }

    public void delete(String telefono) {
        repository.deleteById(telefono);
    }
}
