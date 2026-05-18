package com.tpvrestaurante.tpv.modules.comer.cache;

import org.springframework.stereotype.Service;
import com.tpvrestaurante.tpv.modules.venta.VentaRepository; // AÑADIR IMPORT
import com.tpvrestaurante.tpv.common.base.VentaEstado;     // AÑADIR IMPORT
import jakarta.transaction.Transactional;                   // AÑADIR IMPORT
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ComerCacheService {
    private final ComerCacheRepository repo;
    private final ComerCacheMapper mapper;
    private final VentaRepository ventaRepo; // SEÑALADO: Añadir repositorio de ventas

    // Actualizar constructor
    public ComerCacheService(ComerCacheRepository r, ComerCacheMapper m, VentaRepository vr) {
        this.repo = r;
        this.mapper = m;
        this.ventaRepo = vr;
    }

    public List<ComerCacheDto> findAll() {
        return repo.findAll().stream().map(mapper::toDto).collect(Collectors.toList());
    }

    public ComerCacheDto findByMesa(Integer mesa) {
        return repo.findById(mesa).map(mapper::toDto)
                .orElseThrow(() -> new RuntimeException("Mesa no activa en cache"));
    }

    public ComerCacheDto save(ComerCacheDto dto) {
        return mapper.toDto(repo.save(mapper.toEntity(dto)));
    }

    @Transactional
    public void delete(Integer mesa) {
        repo.findById(mesa).ifPresent(cache -> {
            if (cache.getVentaId() != null) {
                ventaRepo.findById(cache.getVentaId()).ifPresent(venta -> {
                    if (venta.getEstado() == VentaEstado.PENDIENTE) {
                        venta.setEstado(VentaEstado.ANULADA);
                        ventaRepo.save(venta);
                    }
                });
            }
        });
        repo.deleteById(mesa);
    }
}
