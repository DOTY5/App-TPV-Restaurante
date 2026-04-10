package com.tpvrestaurante.tpv.modules.empresa;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmpresaService {
    private final EmpresaRepository empresaRepo;
    private final EmpresaMapper empresaMapper;

    public EmpresaService(EmpresaRepository er, EmpresaMapper em) {
        this.empresaRepo = er;
        this.empresaMapper = em;
    }

    public List<EmpresaDto> findAll() {
        return empresaRepo.findAll().stream()
                .map(empresaMapper::toDto)
                .collect(Collectors.toList());
    }

    public EmpresaDto findById(Integer id) {
        return empresaRepo.findById(id)
                .map(empresaMapper::toDto)
                .orElseThrow(() -> new RuntimeException("Datos de empresa no encontrados"));
    }

    public EmpresaDto save(EmpresaDto dto) {
        EmpresaEntity entity = empresaMapper.toEntity(dto);
        return empresaMapper.toDto(empresaRepo.save(entity));
    }
}
