package com.tpvrestaurante.tpv.modules.categoria;

public class CategoriaDto {
    private Short id;
    private String nombre;

    public CategoriaDto() {}

    public Short getId() { return id; }
    public void setId(Short id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
}
