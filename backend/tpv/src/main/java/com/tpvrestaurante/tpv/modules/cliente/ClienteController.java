package com.tpvrestaurante.tpv.modules.cliente;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/clientes")
public class ClienteController {

    private final ClienteService clienteService;

    public ClienteController(ClienteService cs) {
        this.clienteService = cs;
    }

    @GetMapping("/{id}")
    public ClienteDto getById(@PathVariable Integer id) {
        return clienteService.findById(id);
    }

    @GetMapping
    public List<ClienteDto> getAll() {
        return clienteService.findAll();
    }

    @PostMapping
    public ClienteDto save(@RequestBody ClienteDto dto) {
        return clienteService.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        clienteService.delete(id);
    }
}
