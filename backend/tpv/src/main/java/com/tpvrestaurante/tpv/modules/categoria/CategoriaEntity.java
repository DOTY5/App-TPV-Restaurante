package com.tpvrestaurante.tpv.modules.categoria;

import com.tpvrestaurante.tpv.common.base.BaseEntity;

import jakarta.persistence.*;

@Entity
@Table(name = "categoria")
public class CategoriaEntity extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Short id;

    @Column(nullable = false, length = 45)
    private String nombre;

    public CategoriaEntity() {}

    public Short getId() { return id; }
    public void setId(Short id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
}
