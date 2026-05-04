package com.tpvrestaurante.tpv.modules.comer.cache;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ComerCacheService {
    private final ComerCacheRepository repo;
    private final ComerCacheMapper mapper;

    public ComerCacheService(ComerCacheRepository r, ComerCacheMapper m) {
        this.repo = r;
        this.mapper = m;
    }

    public List<ComerCacheDto> findAll() {
        return repo.findAll().stream().map(mapper::toDto).collect(Collectors.toList());
    }

    public ComerCacheDto findByMesa(Integer mesa) {
        return repo.findById(mesa).map(mapper::toDto)
                .orElseThrow(() -> new RuntimeException("Mesa no activa en cache"));
    }

    public ComerCacheDto save(ComerCacheDto dto) {
        return mapper.toDto(repo.save(mapper.toEntity(dto)));
    }

    public void delete(Integer mesa) {
        repo.deleteById(mesa);
    }
}
