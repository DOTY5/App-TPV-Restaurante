package com.tpvrestaurante.tpv.modules.venta;

import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.tpvrestaurante.tpv.modules.venta.historial.VentaEstadisticasDto;
import com.tpvrestaurante.tpv.modules.venta.historial.VentaHistorialDto;
import com.tpvrestaurante.tpv.modules.venta.historial.VentaResumenMensualDto;

@Service
public class VentaService {
    private final VentaRepository repo;
    private final VentaMapper mapper;

    public VentaService(VentaRepository vr, VentaMapper vm) {
        this.repo = vr;
        this.mapper = vm;
    }

    public VentaDto findById(Long id) {
        return repo.findById(id)
            .map(mapper::toDto)
            .orElseThrow(() -> new RuntimeException("Venta no encontrada"));
    }

    public List<VentaHistorialDto> getHistorial() {
        return repo.findHistorialCompleto();
    }
    
    public List<VentaResumenMensualDto> getHistorialAgrupado() {
        return repo.findHistorialAgrupado();
    }

    public List<VentaHistorialDto> getHistorialDia() {
        LocalDateTime ahora = LocalDateTime.now();
        LocalDateTime inicio;

        if (ahora.toLocalTime().isBefore(LocalTime.of(1, 0))) 
            inicio = ahora.minusDays(1).with(LocalTime.of(1, 0, 0, 0));
        else inicio = ahora.with(LocalTime.of(1, 0, 0, 0));
        
        LocalDateTime fin = inicio.plusDays(1);
        return repo.findHistorialPorRango(inicio, fin);
    }

    public List<VentaHistorialDto> getHistorialMes() {
        LocalDateTime ahora = LocalDateTime.now();
        LocalDateTime inicio;

        if (ahora.toLocalTime().isBefore(LocalTime.of(1, 0))) 
            inicio = ahora.minusDays(1).withDayOfMonth(1).with(LocalTime.of(1, 0, 0, 0));
        else inicio = ahora.withDayOfMonth(1).with(LocalTime.of(1, 0, 0, 0));
        
        LocalDateTime fin = inicio.plusMonths(1);
        return repo.findHistorialPorRango(inicio, fin);
    }

    public List<VentaHistorialDto> getHistorialRango(LocalDateTime inicio, LocalDateTime fin) {
        return repo.findHistorialPorRango(inicio, fin);
    }

    public List<VentaDto> findAll() {
        return repo.findAll().stream()
            .map(mapper::toDto)
            .collect(Collectors.toList());
    }

    public VentaDto save(VentaDto dto) {
        VentaEntity entity = mapper.toEntity(dto);
        
        boolean esNuevo = entity.getId() == null;

        if (esNuevo && (entity.getnTicket() == null || entity.getnTicket().isEmpty())) {
            entity.setnTicket("TEMP-" + System.currentTimeMillis());
        }
        
        VentaEntity guardada = repo.save(entity);
        
        if (esNuevo && guardada.getnTicket().startsWith("TEMP-")) {
            guardada.setnTicket("TKT-" + guardada.getId());
            return mapper.toDto(repo.save(guardada));
        }
        
        return mapper.toDto(guardada);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    public VentaEstadisticasDto getEstadisticasReferencia(String ref) {
    return repo.getEstadisticasPorReferencia(ref);
}

}