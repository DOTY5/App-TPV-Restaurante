package com.tpvrestaurante.tpv.modules.direccion.calle;

import jakarta.persistence.*;

@Entity
@Table(name = "calle")
public class CalleEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @Column(name = "via_tipo")
    private String viaTipo;

    @Column(name = "nombre")
    private String nombre;

    public CalleEntity() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getViaTipo() { return viaTipo; }
    public void setViaTipo(String v) { this.viaTipo = v; }
    public String getNombre() { return nombre; }
    public void setNombre(String n) { this.nombre = n; }
}
