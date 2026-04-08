package com.tpvrestaurante.tpv.modules.transaccion;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import org.hibernate.annotations.CreationTimestamp;

import com.tpvrestaurante.tpv.modules.venta.VentaEntity;

@Entity
@Table(name = "transaccion")
public class TransaccionEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "venta_id", nullable = false)
    private VentaEntity venta;

    @Column(name = "pago_efectivo")
    private BigDecimal pagoEfectivo;

    @Column(name = "pago_tarjeta")
    private BigDecimal pagoTarjeta;

    @Column(name = "pago_otro")
    private BigDecimal pagoOtro;

    @Column(name = "monto_total_pagado", insertable = false, updatable = false)
    private BigDecimal montoTotalPagado;

    @Column(name = "referencia")
    private String referencia;

    @CreationTimestamp
    @Column(name = "fecha_pago", updatable = false)
    private LocalDateTime fechaPago;

    public TransaccionEntity() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public VentaEntity getVenta() { return venta; }
    public void setVenta(VentaEntity v) { this.venta = v; }
    public BigDecimal getPagoEfectivo() { return pagoEfectivo; }
    public void setPagoEfectivo(BigDecimal p) { this.pagoEfectivo = p; }
    public BigDecimal getPagoTarjeta() { return pagoTarjeta; }
    public void setPagoTarjeta(BigDecimal p) { this.pagoTarjeta = p; }
    public BigDecimal getPagoOtro() { return pagoOtro; }
    public void setPagoOtro(BigDecimal p) { this.pagoOtro = p; }
    public BigDecimal getMontoTotalPagado() { return montoTotalPagado; }
    public String getReferencia() { return referencia; }
    public void setReferencia(String r) { this.referencia = r; }
    public LocalDateTime getFechaPago() { return fechaPago; }
}
