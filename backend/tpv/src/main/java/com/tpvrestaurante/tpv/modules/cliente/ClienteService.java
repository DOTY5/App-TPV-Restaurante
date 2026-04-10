package com.tpvrestaurante.tpv.modules.cliente;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

@Service
public class ClienteService {
    private final ClienteRepository clienteRepo;
    private final ClienteMapper clienteMapper;

    public ClienteService(ClienteRepository cr, ClienteMapper cm) {
        this.clienteRepo = cr;
        this.clienteMapper = cm;
    }

    public ClienteDto findById(Integer id) {
        return clienteRepo.findById(id)
            .map(clienteMapper::toDto)
            .orElseThrow(() -> new RuntimeException("Cliente no encontrado"));
    }

    public List<ClienteDto> findAll() {
        return clienteRepo.findAll().stream()
            .map(clienteMapper::toDto)
            .collect(Collectors.toList());
    }

    public ClienteDto save(ClienteDto dto) {
        return clienteMapper.toDto(clienteRepo.save(clienteMapper.toEntity(dto)));
    }

    public void delete(Integer id) {
        clienteRepo.deleteById(id);
    }
}

