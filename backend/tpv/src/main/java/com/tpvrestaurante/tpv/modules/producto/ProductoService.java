package com.tpvrestaurante.tpv.modules.producto;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

@Service
public class ProductoService {
    private final ProductoRepository productoRepo;
    private final ProductoMapper productoMapper;

    public ProductoService(ProductoRepository pr, ProductoMapper pm) {
        this.productoRepo = pr;
        this.productoMapper = pm;
    }

    public ProductoDto findById(Integer id) {
        return productoRepo.findById(id)
            .map(productoMapper::toDto)
            .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
    }

    public List<ProductoDto> findAll() {
        return productoRepo.findAll().stream()
            .map(productoMapper::toDto)
            .collect(Collectors.toList());
    }

    public ProductoDto save(ProductoDto dto) {
        return productoMapper.toDto(productoRepo.save(productoMapper.toEntity(dto)));
    }

    public void delete(Integer id) {
        productoRepo.deleteById(id);
    }
}

