package com.tpvrestaurante.tpv.modules.comer.cache;

import java.time.LocalDateTime;

public class ComerCacheDto {
    private Integer mesa;
    private Short nPersonas;
    private LocalDateTime horaTerminado;
    private Long pedidoId;
    private Long ventaId;

    public ComerCacheDto() {}

    public Integer getMesa() { return mesa; }
    public void setMesa(Integer mesa) { this.mesa = mesa; }
    public Short getnPersonas() { return nPersonas; }
    public void setnPersonas(Short nPersonas) { this.nPersonas = nPersonas; }
    public LocalDateTime getHoraTerminado() { return horaTerminado; }
    public void setHoraTerminado(LocalDateTime horaTerminado) { this.horaTerminado = horaTerminado; }
    public Long getPedidoId() { return pedidoId; }
    public void setPedidoId(Long pedidoId) { this.pedidoId = pedidoId; }
    public Long getVentaId() { return ventaId; }
    public void setVentaId(Long ventaId) { this.ventaId = ventaId; }
}
