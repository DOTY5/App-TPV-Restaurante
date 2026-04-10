package com.tpvrestaurante.tpv.modules.direccion;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

@Service
public class DireccionService {
    private final DireccionRepository direccionRepo;
    private final DireccionMapper direccionMapper;

    public DireccionService(DireccionRepository dr, DireccionMapper dm) {
        this.direccionRepo = dr;
        this.direccionMapper = dm;
    }

    public DireccionDto findById(Integer id) {
        return direccionRepo.findById(id)
            .map(direccionMapper::toDto)
            .orElseThrow(() -> new RuntimeException("Dirección no encontrada"));
    }

    public List<DireccionDto> findAll() {
        return direccionRepo.findAll().stream()
            .map(direccionMapper::toDto)
            .collect(Collectors.toList());
    }

    public DireccionDto save(DireccionDto dto) {
        return direccionMapper.toDto(direccionRepo.save(direccionMapper.toEntity(dto)));
    }

    public void delete(Integer id) {
        direccionRepo.deleteById(id);
    }
}
