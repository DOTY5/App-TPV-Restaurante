package com.tpvrestaurante.tpv.modules.domicilio;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DomicilioService {
    private final DomicilioRepository repository;
    private final DomicilioMapper mapper;

    public DomicilioService(DomicilioRepository repository, DomicilioMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    public List<DomicilioDto> findAll() {
        return repository.findAll().stream().map(mapper::toDto).collect(Collectors.toList());
    }

    public DomicilioDto findById(Long id) {
        return repository.findById(id).map(mapper::toDto)
                .orElseThrow(() -> new RuntimeException("Domicilio no encontrado"));
    }

    public Integer findMostUsedDireccionId(String telefono) {
        return repository.findMostUsedDireccionId(telefono).orElse(null);
    }


    public DomicilioDto save(DomicilioDto dto) {
        return mapper.toDto(repository.save(mapper.toEntity(dto)));
    }
}
