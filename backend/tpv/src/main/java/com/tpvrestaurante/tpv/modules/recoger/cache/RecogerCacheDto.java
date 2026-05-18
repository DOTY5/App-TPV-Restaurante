package com.tpvrestaurante.tpv.modules.recoger.cache;

import java.time.LocalDateTime;

public class RecogerCacheDto {
    private Integer nTicket;
    private String nombre;
    private LocalDateTime horaRecogida;
    private Long pedidoId;
    private Long ventaId;

    public RecogerCacheDto() {}

    public Integer getnTicket() { return nTicket; }
    public void setnTicket(Integer nTicket) { this.nTicket = nTicket; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public LocalDateTime getHoraRecogida() { return horaRecogida; }
    public void setHoraRecogida(LocalDateTime horaRecogida) { this.horaRecogida = horaRecogida; }
    public Long getPedidoId() { return pedidoId; }
    public void setPedidoId(Long pedidoId) { this.pedidoId = pedidoId; }
    public Long getVentaId() { return ventaId; }
    public void setVentaId(Long ventaId) { this.ventaId = ventaId; }
}
