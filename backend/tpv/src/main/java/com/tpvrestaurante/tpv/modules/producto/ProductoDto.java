package com.tpvrestaurante.tpv.modules.producto;

import java.math.BigDecimal;

public class ProductoDto {
    private Integer id;
    private Integer codigo;
    private String nombre;
    private BigDecimal precio;
    private Short categoriaId;
    private Boolean estado;

    public ProductoDto() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public Integer getCodigo() { return codigo; }
    public void setCodigo(Integer codigo) { this.codigo = codigo; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public BigDecimal getPrecio() { return precio; }
    public void setPrecio(BigDecimal precio) { this.precio = precio; }
    public Boolean getEstado() { return estado; }
    public void setEstado(Boolean estado) { this.estado = estado; }
    public Short getCategoriaId() { return categoriaId; }
    public void setCategoriaId(Short categoriaId) { this.categoriaId = categoriaId; }
}
