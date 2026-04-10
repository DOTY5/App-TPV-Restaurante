package com.tpvrestaurante.tpv.modules.recoger;

import java.time.LocalDateTime;

public class RecogerDto {
    private Long id;
    private Short nTicket;
    private String nombre;
    private LocalDateTime horaRecogida;

    public RecogerDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Short getnTicket() { return nTicket; }
    public void setnTicket(Short nTicket) { this.nTicket = nTicket; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public LocalDateTime getHoraRecogida() { return horaRecogida; }
    public void setHoraRecogida(LocalDateTime horaRecogida) { this.horaRecogida = horaRecogida; }
}
