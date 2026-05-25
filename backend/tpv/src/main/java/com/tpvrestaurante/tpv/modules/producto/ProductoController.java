package com.tpvrestaurante.tpv.modules.producto;

import org.springframework.web.bind.annotation.*;

import com.tpvrestaurante.tpv.modules.producto.join.ProductoCategoriaDTO;

import java.util.List;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {
    private final ProductoService service;

    public ProductoController(ProductoService s) {
        this.service = s;
    }

    @GetMapping
    public List<ProductoDto> getAll() {
        return service.findAll();
    }

    @GetMapping("/lista")
    public List<ProductoCategoriaDTO> getCatalogo() {
        return service.getList();
    }

    @PostMapping("/saveall")
    public List<ProductoDto> saveAll(@RequestBody List<ProductoDto> dtos) {
        return service.saveAll(dtos);
    }

    @GetMapping("/codigo/{codigo}")
    public ProductoDto getByCodigo(@PathVariable String codigo) {
        return service.findByCodigo(codigo);
    }

    @GetMapping("/{id}")
    public ProductoDto getById(@PathVariable Integer id) {
        return service.findById(id);
    }

    @PostMapping
    public ProductoDto create(
            @RequestBody ProductoDto dto,
            @RequestHeader(value = "X-Sincronizacion", required = false) String esSincro) {
        
        try {
            ProductoDto productoExistente = service.findByCodigo(dto.getCodigo());
            if (productoExistente != null) {
                dto.setId(productoExistente.getId()); 
                
                if ("true".equals(esSincro)) {
                    return service.saveSilencioso(dto);
                }
                return service.save(dto);
            }
        } catch (RuntimeException e) {
        }

        if ("true".equals(esSincro)) {
            return service.saveSilencioso(dto);
        }
        
        return service.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }
}
