package com.tpvrestaurante.tpv.modules.comer;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ComerService {
    private final ComerRepository repository;
    private final ComerMapper mapper;

    public ComerService(ComerRepository repository, ComerMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    public List<ComerDto> findAll() {
        return repository.findAll().stream().map(mapper::toDto).collect(Collectors.toList());
    }

    public ComerDto findById(Long id) {
        return repository.findById(id).map(mapper::toDto)
                .orElseThrow(() -> new RuntimeException("Servicio no encontrado"));
    }

    public ComerDto save(ComerDto dto) {
        return mapper.toDto(repository.save(mapper.toEntity(dto)));
    }
}
