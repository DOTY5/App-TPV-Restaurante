package com.tpvrestaurante.tpv.modules.transaccion;

import com.tpvrestaurante.tpv.modules.venta.VentaEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import org.hibernate.annotations.CreationTimestamp;

@Entity
@Table(name = "transaccion")
public class TransaccionEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "venta_id", nullable = false)
    private VentaEntity venta;

    @Column(name = "pago_efectivo", precision = 10, scale = 2)
    private BigDecimal pagoEfectivo;

    @Column(name = "pago_tarjeta", precision = 10, scale = 2)
    private BigDecimal pagoTarjeta;

    @Column(name = "pago_otro", precision = 10, scale = 2)
    private BigDecimal pagoOtro;

    @Column(name = "monto_total_pagado", insertable = false, updatable = false)
    private BigDecimal montoTotalPagado;

    @Column(name = "referencia", length = 45)
    private String referencia;

    @CreationTimestamp
    @Column(name = "fecha", updatable = false)
    private LocalDateTime fecha;

    public TransaccionEntity() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public VentaEntity getVenta() { return venta; }
    public void setVenta(VentaEntity venta) { this.venta = venta; }
    public BigDecimal getPagoEfectivo() { return pagoEfectivo; }
    public void setPagoEfectivo(BigDecimal pagoEfectivo) { this.pagoEfectivo = pagoEfectivo; }
    public BigDecimal getPagoTarjeta() { return pagoTarjeta; }
    public void setPagoTarjeta(BigDecimal pagoTarjeta) { this.pagoTarjeta = pagoTarjeta; }
    public BigDecimal getPagoOtro() { return pagoOtro; }
    public void setPagoOtro(BigDecimal pagoOtro) { this.pagoOtro = pagoOtro; }
    public BigDecimal getMontoTotalPagado() { return montoTotalPagado; }
    public String getReferencia() { return referencia; }
    public void setReferencia(String referencia) { this.referencia = referencia; }
    public LocalDateTime getFecha() { return fecha; }
}
