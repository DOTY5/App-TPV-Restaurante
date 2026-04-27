package com.tpvrestaurante.tpv.modules.domicilio;

import com.tpvrestaurante.tpv.common.base.BaseEntity;
import com.tpvrestaurante.tpv.modules.direccion.DireccionEntity;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "domicilio")
public class DomicilioEntity extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 20)
    private String telefono;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "direccion_id", nullable = false)
    private DireccionEntity direccion;

    @Column(name = "hora_deseada")
    private LocalDateTime horaDeseada;

    @Column(length = 255)
    private String detalles;

    public DomicilioEntity() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }
    public DireccionEntity getDireccion() { return direccion; }
    public void setDireccion(DireccionEntity direccion) { this.direccion = direccion; }
    public LocalDateTime getHoraDeseada() { return horaDeseada; }
    public void setHoraDeseada(LocalDateTime horaDeseada) { this.horaDeseada = horaDeseada; }
    public String getDetalles() { return detalles; }
    public void setDetalles(String detalles) { this.detalles = detalles; }
}
