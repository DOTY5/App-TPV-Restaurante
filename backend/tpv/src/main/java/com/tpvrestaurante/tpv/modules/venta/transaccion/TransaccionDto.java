package com.tpvrestaurante.tpv.modules.venta.transaccion;

import java.math.BigDecimal;

public class TransaccionDto {
    private Integer id;
    private Long ventaId;
    private Integer metodoPagoId;
    private BigDecimal monto;
    private String referencia;
    
    public TransaccionDto() {}
    
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public Long getVentaId() { return ventaId; }
    public void setVentaId(Long ventaId) { this.ventaId = ventaId; }
    public Integer getMetodoPagoId() { return metodoPagoId; }
    public void setMetodoPagoId(Integer metodoPagoId) { this.metodoPagoId = metodoPagoId; }
    public BigDecimal getMonto() { return monto; }
    public void setMonto(BigDecimal monto) { this.monto = monto; }
    public String getReferencia() { return referencia; }
    public void setReferencia(String referencia) { this.referencia = referencia; }
}

