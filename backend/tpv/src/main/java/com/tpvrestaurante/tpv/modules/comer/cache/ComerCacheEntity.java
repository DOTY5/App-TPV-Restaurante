package com.tpvrestaurante.tpv.modules.comer.cache;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "comer_cache")
public class ComerCacheEntity {

    @Id
    @Column(name = "mesa")
    private Integer mesa;

    @Column(name = "n_personas", nullable = false)
    private Short nPersonas;

    @Column(name = "hora_terminado")
    private LocalDateTime horaTerminado;

    @Column(name = "pedido_id")
    private Long pedidoId;

    @Column(name = "venta_id")
    private Long ventaId;

    public ComerCacheEntity() {}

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
