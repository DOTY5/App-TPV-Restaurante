package com.tpvrestaurante.tpv.modules.pedido;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.tpvrestaurante.tpv.modules.pedido.join.PedidoDetalleDTO;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PedidoService {
    private final PedidoRepository repository;
    private final PedidoMapper mapper;

    public PedidoService(PedidoRepository repository, PedidoMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    public List<PedidoDto> findAll() {
        return repository.findAll().stream().map(mapper::toDto).collect(Collectors.toList());
    }

    public PedidoDto findById(Long id) {
        return repository.findById(id).map(mapper::toDto)
                .orElseThrow(() -> new RuntimeException("Pedido no encontrado"));
    }

    public List<PedidoDetalleDTO> findDetallesByPedidoId(Long id) {
        return repository.findAllDetallesByPedidoId(id);
    }

    @Transactional
    public PedidoDto save(PedidoDto dto) {
        PedidoEntity entity = mapper.toEntity(dto);
        return mapper.toDto(repository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        repository.deleteById(id);
    }
}
