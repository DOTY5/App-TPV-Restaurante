package com.tpvrestaurante.tpv.modules.domicilio.cache;

import java.time.LocalDateTime;

public class DomicilioCacheDto {
    private String telefono;
    private Integer direccionId;
    private LocalDateTime horaDeseada;
    private String detalles;
    private Long pedidoId;
    private Long ventaId;

    public DomicilioCacheDto() {}

    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }
    public Integer getDireccionId() { return direccionId; }
    public void setDireccionId(Integer direccionId) { this.direccionId = direccionId; }
    public LocalDateTime getHoraDeseada() { return horaDeseada; }
    public void setHoraDeseada(LocalDateTime horaDeseada) { this.horaDeseada = horaDeseada; }
    public String getDetalles() { return detalles; }
    public void setDetalles(String detalles) { this.detalles = detalles; }
    public Long getPedidoId() { return pedidoId; }
    public void setPedidoId(Long pedidoId) { this.pedidoId = pedidoId; }
    public Long getVentaId() { return ventaId; }
    public void setVentaId(Long ventaId) { this.ventaId = ventaId; }
}
