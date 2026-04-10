package com.tpvrestaurante.tpv.modules.transaccion;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

@Service
public class TransaccionService {
    private final TransaccionRepository transaccionRepo;
    private final TransaccionMapper transaccionMapper;

    public TransaccionService(TransaccionRepository tr, TransaccionMapper tm) {
        this.transaccionRepo = tr;
        this.transaccionMapper = tm;
    }

    public TransaccionDto findById(Long id) {
        return transaccionRepo.findById(id)
            .map(transaccionMapper::toDto)
            .orElseThrow(() -> new RuntimeException("Transacción no encontrada"));
    }

    public List<TransaccionDto> findAll() {
        return transaccionRepo.findAll().stream()
            .map(transaccionMapper::toDto)
            .collect(Collectors.toList());
    }

    public TransaccionDto save(TransaccionDto dto) {
        return transaccionMapper.toDto(transaccionRepo.save(transaccionMapper.toEntity(dto)));
    }

    public void delete(Long id) {
        transaccionRepo.deleteById(id);
    }
}