package com.tpvrestaurante.tpv.modules.recoger.cache;

import org.springframework.stereotype.Service;
import com.tpvrestaurante.tpv.modules.venta.VentaRepository; // AÑADIR IMPORT
import com.tpvrestaurante.tpv.common.base.VentaEstado;     // AÑADIR IMPORT
import jakarta.transaction.Transactional;                   // AÑADIR IMPORT
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RecogerCacheService {
    private final RecogerCacheRepository repository;
    private final RecogerCacheMapper mapper;
    private final VentaRepository ventaRepo; // SEÑALADO: Añadir repositorio de ventas

    // Actualizar constructor
    public RecogerCacheService(RecogerCacheRepository repository, RecogerCacheMapper mapper, VentaRepository vr) {
        this.repository = repository;
        this.mapper = mapper;
        this.ventaRepo = vr;
    }

    public List<RecogerCacheDto> findAll() {
        return repository.findAll().stream().map(mapper::toDto).collect(Collectors.toList());
    }

    public RecogerCacheDto findByTicket(Integer nTicket) {
        return repository.findById(nTicket).map(mapper::toDto).orElseThrow(() -> new RuntimeException("Cache de recogida no encontrada"));
    }

    public RecogerCacheDto save(RecogerCacheDto dto) {
        return mapper.toDto(repository.save(mapper.toEntity(dto)));
    }

    @Transactional
    public void delete(Integer nTicket) {
        repository.findById(nTicket).ifPresent(cache -> {
            if (cache.getVentaId() != null) {
                ventaRepo.findById(cache.getVentaId()).ifPresent(venta -> {
                    if (venta.getEstado() == VentaEstado.PENDIENTE) {
                        venta.setEstado(VentaEstado.ANULADA);
                        ventaRepo.save(venta);
                    }
                });
            }
        });
        repository.deleteById(nTicket);
    }
}
