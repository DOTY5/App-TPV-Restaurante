package com.tpvrestaurante.tpv.modules.recoger;

import jakarta.persistence.*;
import java.time.LocalDateTime;

import com.tpvrestaurante.tpv.common.base.BaseEntity;

@Entity
@Table(name = "recoger")
public class RecogerEntity extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "n_ticket", nullable = false)
    private Integer nTicket;

    @Column(name = "nombre", length = 45)
    private String nombre;

    @Column(name = "hora_recogida", updatable = false)
    private LocalDateTime horaRecogida;

    public RecogerEntity() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Integer getnTicket() { return nTicket; }
    public void setnTicket(Integer nTicket) { this.nTicket = nTicket; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public LocalDateTime getHoraRecogida() { return horaRecogida; }
    public void setHoraRecogida(LocalDateTime horaRecogida) { this.horaRecogida = horaRecogida; }
}
