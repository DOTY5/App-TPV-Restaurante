package com.tpvrestaurante.tpv.modules.domicilio.cache;

import org.springframework.stereotype.Service;
import com.tpvrestaurante.tpv.modules.venta.VentaRepository; // AÑADIR IMPORT
import com.tpvrestaurante.tpv.common.base.VentaEstado;     // AÑADIR IMPORT
import jakarta.transaction.Transactional;                   // AÑADIR IMPORT
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DomicilioCacheService {
    private final DomicilioCacheRepository repository;
    private final DomicilioCacheMapper mapper;
    private final VentaRepository ventaRepo; // SEÑALADO: Añadir repositorio de ventas

    // Actualizar constructor
    public DomicilioCacheService(DomicilioCacheRepository repository, DomicilioCacheMapper mapper, VentaRepository vr) {
        this.repository = repository;
        this.mapper = mapper;
        this.ventaRepo = vr;
    }

    public List<DomicilioCacheDto> findAll() {
        return repository.findAll().stream().map(mapper::toDto).collect(Collectors.toList());
    }

    public DomicilioCacheDto findByTelefono(String telefono) {
        return repository.findById(telefono).map(mapper::toDto).orElseThrow(() -> new RuntimeException("Cache de domicilio no encontrada"));
    }

    public DomicilioCacheDto save(DomicilioCacheDto dto) {
        return mapper.toDto(repository.save(mapper.toEntity(dto)));
    }

    @Transactional
    public void delete(String telefono) {
        repository.findById(telefono).ifPresent(cache -> {
            if (cache.getVentaId() != null) {
                ventaRepo.findById(cache.getVentaId()).ifPresent(venta -> {
                    if (venta.getEstado() == VentaEstado.PENDIENTE) {
                        venta.setEstado(VentaEstado.ANULADA);
                        ventaRepo.save(venta);
                    }
                });
            }
        });
        repository.deleteById(telefono);
    }
}
