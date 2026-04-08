package com.tpvrestaurante.tpv.modules.categoria;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

@Service
public class CategoriaService {
    private final CategoriaRepository categoriaRepo;
    private final CategoriaMapper categoriaMapper;

    public CategoriaService(CategoriaRepository cr, CategoriaMapper cm) {
        this.categoriaRepo = cr;
        this.categoriaMapper = cm;
    }

    public CategoriaDto findById(Integer id) {
        return categoriaRepo.findById(id)
            .map(categoriaMapper::toDto)
            .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));
    }

    public List<CategoriaDto> findAll() {
        return categoriaRepo.findAll().stream()
            .map(categoriaMapper::toDto)
            .collect(Collectors.toList());
    }

    public CategoriaDto save(CategoriaDto dto) {
        return categoriaMapper.toDto(categoriaRepo.save(categoriaMapper.toEntity(dto)));
    }
}


