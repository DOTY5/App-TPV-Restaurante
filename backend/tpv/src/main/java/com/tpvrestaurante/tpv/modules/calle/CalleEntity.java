package com.tpvrestaurante.tpv.modules.calle;

import com.tpvrestaurante.tpv.common.base.BaseEntity;

import jakarta.persistence.*;

@Entity
@Table(name = "calle")
public class CalleEntity extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "via_tipo", nullable = false, length = 20)
    private String viaTipo;

    @Column(name = "nombre", nullable = false, length = 100)
    private String nombre;

    public CalleEntity() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getViaTipo() { return viaTipo; }
    public void setViaTipo(String viaTipo) { this.viaTipo = viaTipo; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
}
