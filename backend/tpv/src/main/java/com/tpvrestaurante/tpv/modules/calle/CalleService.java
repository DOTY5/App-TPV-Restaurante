package com.tpvrestaurante.tpv.modules.calle;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CalleService {
    private final CalleRepository repository;
    private final CalleMapper mapper;

    public CalleService(CalleRepository repository, CalleMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    public List<CalleDto> findAll() {
        return repository.findAll().stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());
    }

    public CalleDto findById(Integer id) {
        return repository.findById(id)
                .map(mapper::toDto)
                .orElseThrow(() -> new RuntimeException("Calle no encontrada"));
    }

    public CalleDto save(CalleDto dto) {
        CalleEntity entity = mapper.toEntity(dto);
        return mapper.toDto(repository.save(entity));
    }

    public void delete(Integer id) {
        repository.deleteById(id);
    }
}
