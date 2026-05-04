package com.tpvrestaurante.tpv.modules.recoger.cache;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RecogerCacheService {
    private final RecogerCacheRepository repository;
    private final RecogerCacheMapper mapper;

    public RecogerCacheService(RecogerCacheRepository repository, RecogerCacheMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    public List<RecogerCacheDto> findAll() {
        return repository.findAll().stream().map(mapper::toDto).collect(Collectors.toList());
    }

    public RecogerCacheDto findByTicket(Integer nTicket) {
        return repository.findById(nTicket).map(mapper::toDto).orElseThrow(() -> new RuntimeException("Ticket no activo"));
    }

    public RecogerCacheDto save(RecogerCacheDto dto) {
        return mapper.toDto(repository.save(mapper.toEntity(dto)));
    }

    public void delete(Integer nTicket) {
        repository.deleteById(nTicket);
    }
}
