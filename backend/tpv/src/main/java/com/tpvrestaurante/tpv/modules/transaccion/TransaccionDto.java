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
    private LocalDateTime fechaPago;

    public TransaccionDto() {}
    
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public Long getVentaId() { return ventaId; }
    public void setVentaId(Long id) { this.ventaId = id; }
    public BigDecimal getPagoEfectivo() { return pagoEfectivo; }
    public void setPagoEfectivo(BigDecimal p) { this.pagoEfectivo = p; }
    public BigDecimal getPagoTarjeta() { return pagoTarjeta; }
    public void setPagoTarjeta(BigDecimal p) { this.pagoTarjeta = p; }
    public BigDecimal getPagoOtro() { return pagoOtro; }
    public void setPagoOtro(BigDecimal p) { this.pagoOtro = p; }
    public BigDecimal getMontoTotalPagado() { return montoTotalPagado; }
    public void setMontoTotalPagado(BigDecimal m) { this.montoTotalPagado = m; }
    public String getReferencia() { return referencia; }
    public void setReferencia(String r) { this.referencia = r; }
    public LocalDateTime getFechaPago() { return fechaPago; }
    public void setFechaPago(LocalDateTime f) { this.fechaPago = f; }
}


