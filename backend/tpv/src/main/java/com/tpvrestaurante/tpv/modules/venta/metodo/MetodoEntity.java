package com.tpvrestaurante.tpv.modules.venta.metodo;

import jakarta.persistence.*;

@Entity
@Table(name = "metodo_pago")
public class MetodoEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @Column(name = "nombre")
    private String nombre;

    public MetodoEntity() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String n) { this.nombre = n; }
}
