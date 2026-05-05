package com.tpvrestaurante.tpv.modules.producto;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.tpvrestaurante.tpv.modules.producto.join.ProductoCategoriaDTO;

import jakarta.transaction.Transactional;

@Service
public class ProductoService {
    private final ProductoRepository repo;
    private final ProductoMapper mapper;

    public ProductoService(ProductoRepository pr, ProductoMapper pm) {
        this.repo = pr;
        this.mapper = pm;
    }

    public ProductoDto findById(Integer id) {
        return repo.findById(id)
            .map(mapper::toDto)
            .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
    }
    
    public ProductoDto findByCodigo(String codigo) {
        return repo.findByCodigo(codigo)
            .map(mapper::toDto)
            .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
    }

    public List<ProductoDto> findAll() {
        return repo.findAll().stream()
            .map(mapper::toDto)
            .collect(Collectors.toList());
    }

    @Transactional
    public List<ProductoDto> saveAll(List<ProductoDto> dtos) {
        List<ProductoEntity> entidades = dtos.stream()
            .map(dto -> {
            if (dto.getId() != null && dto.getId() < 0) dto.setId(null);
            return mapper.toEntity(dto);
        })
        .collect(Collectors.toList());

        return repo.saveAll(entidades).stream()
            .map(mapper::toDto)
            .collect(Collectors.toList());
    }

    public List<ProductoCategoriaDTO> getList() {
        return repo.findLista();
    }

    public ProductoDto save(ProductoDto dto) {
        return mapper.toDto(repo.save(mapper.toEntity(dto)));
    }

    public void delete(Integer id) {
        repo.deleteById(id);
    }
}

