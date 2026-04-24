package com.tpvrestaurante.tpv.modules.empresa;

import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmpresaService {
    private final EmpresaRepository repo;
    private final EmpresaMapper mapper;

    public EmpresaService(EmpresaRepository er, EmpresaMapper em) {
        this.repo = er;
        this.mapper = em;
    }

    public List<EmpresaDto> findAll() {
        return repo.findAll().stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());
    }

    public EmpresaDto findById(Integer id) {
        return repo.findById(id)
                .map(mapper::toDto)
                .orElseThrow(() -> new RuntimeException("Datos de empresa no encontrados"));
    }

    @Transactional
    public EmpresaDto activarEmpresa(Integer id) {
        repo.desactivarTodas();
        EmpresaEntity entity = repo.findById(id)
            .orElseThrow(() -> new RuntimeException("Empresa no encontrada"));
        entity.setActiva(true);
        return mapper.toDto(repo.save(entity));
    }


    public EmpresaDto save(EmpresaDto dto) {
        EmpresaEntity entity = mapper.toEntity(dto);
        return mapper.toDto(repo.save(entity));
    }
}
