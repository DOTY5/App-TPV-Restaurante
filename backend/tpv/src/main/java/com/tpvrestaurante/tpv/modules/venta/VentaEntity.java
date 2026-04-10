package com.tpvrestaurante.tpv.modules.venta;

import com.tpvrestaurante.tpv.modules.cliente.ClienteEntity;
import com.tpvrestaurante.tpv.modules.pedido.PedidoEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import org.hibernate.annotations.CreationTimestamp;

@Entity
@Table(name = "venta")
public class VentaEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "pedido_id", nullable = false)
    private PedidoEntity pedido;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cliente_id")
    private ClienteEntity cliente;

    @Column(name = "numero_ticket", nullable = false, unique = true, length = 45)
    private String numeroTicket;

    @Column(name = "monto_total", nullable = false, precision = 10, scale = 2)
    private BigDecimal montoTotal;

    @Column(name = "monto_subtotal", insertable = false, updatable = false)
    private BigDecimal montoSubtotal;

    @Column(name = "monto_impuesto", insertable = false, updatable = false)
    private BigDecimal montoImpuesto;

    @CreationTimestamp
    @Column(name = "fecha_emision", updatable = false)
    private LocalDateTime fechaEmision;

    public VentaEntity() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public PedidoEntity getPedido() { return pedido; }
    public void setPedido(PedidoEntity pedido) { this.pedido = pedido; }
    public ClienteEntity getCliente() { return cliente; }
    public void setCliente(ClienteEntity cliente) { this.cliente = cliente; }
    public String getNumeroTicket() { return numeroTicket; }
    public void setNumeroTicket(String numeroTicket) { this.numeroTicket = numeroTicket; }
    public BigDecimal getMontoTotal() { return montoTotal; }
    public void setMontoTotal(BigDecimal montoTotal) { this.montoTotal = montoTotal; }
    public BigDecimal getMontoSubtotal() { return montoSubtotal; }
    public BigDecimal getMontoImpuesto() { return montoImpuesto; }
    public LocalDateTime getFechaEmision() { return fechaEmision; }
}
