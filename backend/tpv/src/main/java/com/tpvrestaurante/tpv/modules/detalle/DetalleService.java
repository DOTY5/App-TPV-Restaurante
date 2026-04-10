package com.tpvrestaurante.tpv.modules.detalle;

import java.util.List;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;

@Service
public class DetalleService {
    private final DetalleRepository detalleRepo;
    private final DetalleMapper detalleMapper;

    public DetalleService(DetalleRepository dr, DetalleMapper dm) {
        this.detalleRepo = dr;
        this.detalleMapper = dm;
    }

    public DetalleDto findById(Long id) {
        return detalleRepo.findById(id)
            .map(detalleMapper::toDto)
            .orElseThrow(() -> new RuntimeException("Detalle de pedido no encontrado"));
    }

    public List<DetalleDto> findAll() {
        return detalleRepo.findAll().stream()
            .map(detalleMapper::toDto)
            .collect(Collectors.toList());
    }

    public List<DetalleDto> findByPedidoId(Long pedidoId) {
        return detalleRepo.findByPedidoId(pedidoId).stream()
            .map(detalleMapper::toDto)
            .collect(Collectors.toList());
    }

    public DetalleDto save(DetalleDto dto) {
        return detalleMapper.toDto(detalleRepo.save(detalleMapper.toEntity(dto)));
    }

    public void delete(Long id) {
        detalleRepo.deleteById(id);
    }
}
