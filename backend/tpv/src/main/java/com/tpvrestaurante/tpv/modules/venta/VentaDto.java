package com.tpvrestaurante.tpv.modules.venta;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.tpvrestaurante.tpv.common.base.VentaEstado;

public class VentaDto {
    private Long id;
    private Long pedidoId;
    private Integer clienteId;
    private String nTicket;
    private VentaEstado estado;
    private BigDecimal montoTotalBruto;
    private BigDecimal montoDescuento;
    private BigDecimal montoTotal;
    private BigDecimal iva;
    private BigDecimal montoSubtotal;
    private BigDecimal montoImpuesto;
    private LocalDateTime fechaEmision;

    public VentaDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getPedidoId() { return pedidoId; }
    public void setPedidoId(Long pedidoId) { this.pedidoId = pedidoId; }
    public Integer getClienteId() { return clienteId; }
    public void setClienteId(Integer clienteId) { this.clienteId = clienteId; }
    public String getnTicket() { return nTicket; }
    public void setnTicket(String nTicket) { this.nTicket = nTicket; }
    public VentaEstado getEstado() { return estado; }
    public void setEstado(VentaEstado estado) { this.estado = estado; }
    public BigDecimal getMontoTotalBruto() { return montoTotalBruto; }
    public void setMontoTotalBruto(BigDecimal montoTotalBruto) { this.montoTotalBruto = montoTotalBruto; }
    public BigDecimal getMontoDescuento() { return montoDescuento; }
    public void setMontoDescuento(BigDecimal montoDescuento) { this.montoDescuento = montoDescuento; }
    public BigDecimal getMontoTotal() { return montoTotal; }
    public void setMontoTotal(BigDecimal montoTotal) { this.montoTotal = montoTotal; }
    public BigDecimal getIva() { return iva; }
    public void setIva(BigDecimal iva) { this.iva = iva; }
    public BigDecimal getMontoSubtotal() { return montoSubtotal; }
    public void setMontoSubtotal(BigDecimal montoSubtotal) { this.montoSubtotal = montoSubtotal; }
    public BigDecimal getMontoImpuesto() { return montoImpuesto; }
    public void setMontoImpuesto(BigDecimal montoImpuesto) { this.montoImpuesto = montoImpuesto; }
    public LocalDateTime getFechaEmision() { return fechaEmision; }
    public void setFechaEmision(LocalDateTime fechaEmision) { this.fechaEmision = fechaEmision; }
}
