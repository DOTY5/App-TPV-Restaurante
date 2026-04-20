package com.tpvrestaurante.tpv.modules.producto;

import com.tpvrestaurante.tpv.modules.categoria.CategoriaEntity;
import org.springframework.stereotype.Component;

@Component
public class ProductoMapper {
    public ProductoDto toDto(ProductoEntity entity) {
        if (entity == null) return null;
        ProductoDto dto = new ProductoDto();
        dto.setId(entity.getId());
        dto.setCodigo(entity.getCodigo());
        dto.setNombre(entity.getNombre());
        dto.setPrecio(entity.getPrecio());
        dto.setEstado(entity.getEstado());
        if (entity.getCategoria() != null) dto.setCategoriaId(entity.getCategoria().getId());
        return dto;
    }

    public ProductoEntity toEntity(ProductoDto dto) {
        if (dto == null) return null;
        ProductoEntity entity = new ProductoEntity();
        if (dto.getId() != null) entity.setId(dto.getId());
        
        entity.setCodigo(dto.getCodigo());
        entity.setNombre(dto.getNombre());
        entity.setPrecio(dto.getPrecio());
        entity.setEstado(dto.getEstado() != null ? dto.getEstado() : true);

        if (dto.getCategoriaId() != null) {
            CategoriaEntity cat = new CategoriaEntity();
            cat.setId(dto.getCategoriaId());
            entity.setCategoria(cat);
        }
        return entity;
    }
}

