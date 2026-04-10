package com.tpvrestaurante.tpv.modules.recoger;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RecogerService {
    private final RecogerRepository repository;
    private final RecogerMapper mapper;

    public RecogerService(RecogerRepository repository, RecogerMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    public List<RecogerDto> findAll() {
        return repository.findAll().stream().map(mapper::toDto).collect(Collectors.toList());
    }

    public RecogerDto findById(Long id) {
        return repository.findById(id).map(mapper::toDto)
                .orElseThrow(() -> new RuntimeException("Registro no encontrado"));
    }

    public RecogerDto save(RecogerDto dto) {
        return mapper.toDto(repository.save(mapper.toEntity(dto)));
    }
}
