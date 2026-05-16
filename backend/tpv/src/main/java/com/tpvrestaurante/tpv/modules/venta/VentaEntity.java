package com.tpvrestaurante.tpv.modules.venta;

import com.tpvrestaurante.tpv.common.base.BaseEntity;
import com.tpvrestaurante.tpv.common.base.VentaEstado;
import com.tpvrestaurante.tpv.modules.cliente.ClienteEntity;
import com.tpvrestaurante.tpv.modules.pedido.PedidoEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "venta")
public class VentaEntity extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pedido_id", nullable = false)
    private PedidoEntity pedido;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cliente_id")
    private ClienteEntity cliente;

    @Column(name = "n_ticket", nullable = false, unique = true, length = 45)
    private String nTicket;

    @Enumerated(EnumType.STRING)
    @Column(name = "estado", nullable = false, length = 20)
    private VentaEstado estado = VentaEstado.PENDIENTE;

    @Column(name = "monto_total_bruto", nullable = false, precision = 10, scale = 2)
    private BigDecimal montoTotalBruto;

    @Column(name = "monto_descuento", precision = 10, scale = 2)
    private BigDecimal montoDescuento = BigDecimal.ZERO;

    @Column(name = "iva", nullable = false, precision = 5, scale = 2)
    private BigDecimal iva = new BigDecimal("10.00");

    @Column(name = "monto_total", insertable = false, updatable = false)
    private BigDecimal montoTotal;

    @Column(name = "monto_subtotal", insertable = false, updatable = false)
    private BigDecimal montoSubtotal;

    @Column(name = "monto_impuesto", insertable = false, updatable = false)
    private BigDecimal montoImpuesto;

    @Column(name = "fecha_emision", insertable = false, updatable = false)
    private LocalDateTime fechaEmision;

    public VentaEntity() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public PedidoEntity getPedido() { return pedido; }
    public void setPedido(PedidoEntity pedido) { this.pedido = pedido; }
    public ClienteEntity getCliente() { return cliente; }
    public void setCliente(ClienteEntity cliente) { this.cliente = cliente; }
    public String getnTicket() { return nTicket; }
    public void setnTicket(String nTicket) { this.nTicket = nTicket; }
    public VentaEstado getEstado() { return estado; }
    public void setEstado(VentaEstado estado) { this.estado = estado; }
    public BigDecimal getMontoTotalBruto() { return montoTotalBruto; }
    public void setMontoTotalBruto(BigDecimal montoTotalBruto) { this.montoTotalBruto = montoTotalBruto; }
    public BigDecimal getMontoDescuento() { return montoDescuento; }
    public void setMontoDescuento(BigDecimal montoDescuento) { this.montoDescuento = montoDescuento; }
    public BigDecimal getIva() { return iva; }
    public void setIva(BigDecimal iva) { this.iva = iva; }
    public BigDecimal getMontoTotal() { return montoTotal; }
    public BigDecimal getMontoSubtotal() { return montoSubtotal; }
    public BigDecimal getMontoImpuesto() { return montoImpuesto; }
    public LocalDateTime getFechaEmision() { return fechaEmision; }
}
