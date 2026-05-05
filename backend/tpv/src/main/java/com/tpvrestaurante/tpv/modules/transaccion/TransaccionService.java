package com.tpvrestaurante.tpv.modules.transaccion;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.tpvrestaurante.tpv.modules.venta.VentaEntity;

import jakarta.persistence.EntityManager;

@Service
public class TransaccionService {
    private final TransaccionRepository transaccionRepo;
    private final TransaccionMapper transaccionMapper;
    private final EntityManager entityManager; 

    public TransaccionService(TransaccionRepository tr, TransaccionMapper tm, EntityManager em) {
        this.transaccionRepo = tr;
        this.transaccionMapper = tm;
        this.entityManager = em;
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
        TransaccionEntity entidad = transaccionMapper.toEntity(dto);
        
        if (dto.getVentaId() != null) 
            entidad.setVenta(entityManager.getReference(VentaEntity.class, dto.getVentaId()));
        
        return transaccionMapper.toDto(transaccionRepo.save(entidad));
    }

    public void delete(Long id) {
        transaccionRepo.deleteById(id);
    }
}