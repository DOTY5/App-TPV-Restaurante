package com.tpvrestaurante.tpv.modules.direccion;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.tpvrestaurante.tpv.modules.direccion.join.DireccionCompletaDTO;

@Service
public class DireccionService {
    private final DireccionRepository repo;
    private final DireccionMapper mapper;

    public DireccionService(DireccionRepository dr, DireccionMapper dm) {
        this.repo = dr;
        this.mapper = dm;
    }

    public DireccionDto findById(Integer id) {
        return repo.findById(id)
            .map(mapper::toDto)
            .orElseThrow(() -> new RuntimeException("Dirección no encontrada"));
    }

    public List<DireccionCompletaDTO> findByTelefono(String telefono) {
        return repo.findAllDireccionesByTelefono(telefono);
    }

    public List<DireccionDto> findAll() {
        return repo.findAll().stream()
            .map(mapper::toDto)
            .collect(Collectors.toList());
    }

    public List<DireccionCompletaDTO> getDireccionCompleta() {
        return repo.getDireccionCompleta();
    }

    public DireccionDto save(DireccionDto dto) {
        return mapper.toDto(repo.save(mapper.toEntity(dto)));
    }

    public void delete(Integer id) {
        repo.deleteById(id);
    }
}
