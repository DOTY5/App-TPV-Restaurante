package com.tpvrestaurante.tpv.modules.producto;

import java.math.BigDecimal;

public class ProductoDto {
    private Integer id;
    private String nombre;
    private BigDecimal precio;
    private Integer categoriaId;

    public ProductoDto() {}
    
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public BigDecimal getPrecio() { return precio; }
    public void setPrecio(BigDecimal precio) { this.precio = precio; }
    public Integer getCategoriaId() { return categoriaId; }
    public void setCategoriaId(Integer categoriaId) { this.categoriaId = categoriaId; }
}
