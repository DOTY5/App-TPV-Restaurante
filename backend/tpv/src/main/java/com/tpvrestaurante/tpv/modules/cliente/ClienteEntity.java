package com.tpvrestaurante.tpv.modules.cliente;

import com.tpvrestaurante.tpv.modules.direccion.DireccionEntity;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;
import org.hibernate.annotations.CreationTimestamp;

@Entity
@Table(name = "cliente")
public class ClienteEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @Column(name = "nombre")
    private String nombre;

    @Column(name = "telefono")
    private String telefono;

    @Column(name = "factura")
    private String factura;

    @CreationTimestamp
    @Column(name = "registro", updatable = false)
    private LocalDateTime registro;

    @ManyToMany
    @JoinTable(
        name = "cliente_direccion",
        joinColumns = @JoinColumn(name = "cliente_id"),
        inverseJoinColumns = @JoinColumn(name = "direccion_id")
    )
    private List<DireccionEntity> direcciones;

    public ClienteEntity() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }
    public String getFactura() { return factura; }
    public void setFactura(String factura) { this.factura = factura; }
    public LocalDateTime getRegistro() { return registro; }
    public List<DireccionEntity> getDirecciones() { return direcciones; }
    public void setDirecciones(List<DireccionEntity> d) { this.direcciones = d; }
}
