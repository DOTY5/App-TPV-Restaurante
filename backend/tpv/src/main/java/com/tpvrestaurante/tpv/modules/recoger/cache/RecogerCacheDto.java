package com.tpvrestaurante.tpv.modules.recoger.cache;

import java.time.LocalDateTime;

public class RecogerCacheDto {
    private Integer nTicket;
    private String nombre;
    private LocalDateTime horaRecogida;

    public RecogerCacheDto() {}

    public Integer getnTicket() { return nTicket; }
    public void setnTicket(Integer nTicket) { this.nTicket = nTicket; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public LocalDateTime getHoraRecogida() { return horaRecogida; }
    public void setHoraRecogida(LocalDateTime horaRecogida) { this.horaRecogida = horaRecogida; }
}

