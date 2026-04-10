package com.tpvrestaurante.tpv.modules.transaccion;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class TransaccionDto {
    private Integer id;
    private Long ventaId;
    private BigDecimal pagoEfectivo;
    private BigDecimal pagoTarjeta;
    private BigDecimal pagoOtro;
    private BigDecimal montoTotalPagado;
    private String referencia;
    private LocalDateTime fecha;

    public TransaccionDto() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public Long getVentaId() { return ventaId; }
    public void setVentaId(Long ventaId) { this.ventaId = ventaId; }
    public BigDecimal getPagoEfectivo() { return pagoEfectivo; }
    public void setPagoEfectivo(BigDecimal pagoEfectivo) { this.pagoEfectivo = pagoEfectivo; }
    public BigDecimal getPagoTarjeta() { return pagoTarjeta; }
    public void setPagoTarjeta(BigDecimal pagoTarjeta) { this.pagoTarjeta = pagoTarjeta; }
    public BigDecimal getPagoOtro() { return pagoOtro; }
    public void setPagoOtro(BigDecimal pagoOtro) { this.pagoOtro = pagoOtro; }
    public BigDecimal getMontoTotalPagado() { return montoTotalPagado; }
    public void setMontoTotalPagado(BigDecimal montoTotalPagado) { this.montoTotalPagado = montoTotalPagado; }
    public String getReferencia() { return referencia; }
    public void setReferencia(String referencia) { this.referencia = referencia; }
    public LocalDateTime getFecha() { return fecha; }
    public void setFecha(LocalDateTime fecha) { this.fecha = fecha; }
}
