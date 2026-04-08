package com.tpvrestaurante.tpv.modules.calle;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

@Service
public class CalleService {
    private final CalleRepository calleRepo;
    private final CalleMapper calleMapper;

    public CalleService(CalleRepository cr, CalleMapper cm) {
        this.calleRepo = cr;
        this.calleMapper = cm;
    }

    public CalleDto findById(Integer id) {
        return calleRepo.findById(id)
            .map(calleMapper::toDto)
            .orElseThrow(() -> new RuntimeException("Calle no encontrada"));
    }

    public List<CalleDto> findAll() {
        return calleRepo.findAll().stream()
            .map(calleMapper::toDto)
            .collect(Collectors.toList());
    }

    public CalleDto save(CalleDto dto) {
        return calleMapper.toDto(calleRepo.save(calleMapper.toEntity(dto)));
    }
}
