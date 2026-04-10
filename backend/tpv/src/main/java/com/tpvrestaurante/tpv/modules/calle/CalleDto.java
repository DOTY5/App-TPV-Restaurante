package com.tpvrestaurante.tpv.modules.calle;

public class CalleDto {
    private Integer id;
    private String viaTipo;
    private String nombre;

    public CalleDto() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getViaTipo() { return viaTipo; }
    public void setViaTipo(String viaTipo) { this.viaTipo = viaTipo; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
}
