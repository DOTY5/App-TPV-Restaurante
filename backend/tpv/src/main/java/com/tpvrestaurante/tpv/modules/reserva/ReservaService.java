package com.tpvrestaurante.tpv.modules.reserva;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReservaService {
    private final ReservaRepository repo;
    private final ReservaMapper mapper;

    public ReservaService(ReservaRepository r, ReservaMapper m) {
        this.repo = r;
        this.mapper = m;
    }

    public List<ReservaDto> findAll() {
        return repo.findAll().stream().map(mapper::toDto).collect(Collectors.toList());
    }

    public ReservaDto findById(Integer id) {
        return repo.findById(id).map(mapper::toDto)
                .orElseThrow(() -> new RuntimeException("Reserva no encontrada"));
    }

    public ReservaDto save(ReservaDto dto) {
        return mapper.toDto(repo.save(mapper.toEntity(dto)));
    }

    public void delete(Integer id) {
        repo.deleteById(id);
    }
}
