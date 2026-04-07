package com.tpvrestaurante.tpv.modules.venta.transaccion;

import jakarta.persistence.*;
import java.math.BigDecimal;

import com.tpvrestaurante.tpv.modules.venta.VentaEntity;
import com.tpvrestaurante.tpv.modules.venta.metodo.MetodoEntity;

@Entity
@Table(name = "transaccion")
public class TransaccionEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "venta_id", nullable = false)
    private VentaEntity venta;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "metodo_pago_id", nullable = false)
    private MetodoEntity metodoPago;

    @Column(name = "monto")
    private BigDecimal monto;

    @Column(name = "referencia")
    private String referencia;

    public TransaccionEntity() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public VentaEntity getVenta() { return venta; }
    public void setVenta(VentaEntity v) { this.venta = v; }
    public MetodoEntity getMetodoPago() { return metodoPago; }
    public void setMetodoPago(MetodoEntity m) { this.metodoPago = m; }
    public BigDecimal getMonto() { return monto; }
    public void setMonto(BigDecimal m) { this.monto = m; }
    public String getReferencia() { return referencia; }
    public void setReferencia(String r) { this.referencia = r; }
}
