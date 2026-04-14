package com.tpvrestaurante.tpv.modules.venta;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.tpvrestaurante.tpv.modules.venta.historial.VentaHistorialDto;

@Service
public class VentaService {
    private final VentaRepository ventaRepo;
    private final VentaMapper ventaMapper;

    public VentaService(VentaRepository vr, VentaMapper vm) {
        this.ventaRepo = vr;
        this.ventaMapper = vm;
    }

    public VentaDto findById(Long id) {
        return ventaRepo.findById(id)
            .map(ventaMapper::toDto)
            .orElseThrow(() -> new RuntimeException("Venta no encontrada"));
    }

    public List<VentaHistorialDto> getHistorial() {
        return ventaRepo.findHistorialCompleto();
    }

    public List<VentaDto> findAll() {
        return ventaRepo.findAll().stream()
            .map(ventaMapper::toDto)
            .collect(Collectors.toList());
    }

    public VentaDto save(VentaDto dto) {
        return ventaMapper.toDto(ventaRepo.save(ventaMapper.toEntity(dto)));
    }

    public void delete(Long id) {
        ventaRepo.deleteById(id);
    }
}