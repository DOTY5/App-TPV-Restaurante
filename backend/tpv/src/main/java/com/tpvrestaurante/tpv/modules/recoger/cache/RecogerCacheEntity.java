package com.tpvrestaurante.tpv.modules.recoger.cache;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "recoger_cache")
public class RecogerCacheEntity {

    @Id
    @Column(name = "n_ticket")
    private Integer nTicket;

    @Column(name = "nombre", length = 45)
    private String nombre;

    @Column(name = "hora_recogida")
    private LocalDateTime horaRecogida;

    public RecogerCacheEntity() {}

    public Integer getnTicket() { return nTicket; }
    public void setnTicket(Integer nTicket) { this.nTicket = nTicket; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public LocalDateTime getHoraRecogida() { return horaRecogida; }
    public void setHoraRecogida(LocalDateTime horaRecogida) { this.horaRecogida = horaRecogida; }
}
