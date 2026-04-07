package com.tpvrestaurante.tpv.modules.venta;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import com.tpvrestaurante.tpv.modules.cliente.ClienteEntity;
import com.tpvrestaurante.tpv.modules.venta.detalles.DetalleEntity;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "venta")
public class VentaEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @Column(name = "numero_ticket", unique = true, nullable = false)
    private String numeroTicket;

    @Column(name = "monto_total", nullable = false)
    private BigDecimal montoTotal;

    @Column(name = "monto_subtotal", insertable = false, updatable = false)
    private BigDecimal montoSubtotal;

    @Column(name = "monto_impuesto", insertable = false, updatable = false)
    private BigDecimal montoImpuesto;

    @CreationTimestamp
    @Column(name = "fecha_emision", updatable = false)
    private LocalDateTime fechaEmision;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cliente_id")
    private ClienteEntity cliente;

    @OneToMany(mappedBy = "venta", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<DetalleEntity> detalles;

    public VentaEntity() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNumeroTicket() { return numeroTicket; }
    public void setNumeroTicket(String n) { this.numeroTicket = n; }
    public BigDecimal getMontoTotal() { return montoTotal; }
    public void setMontoTotal(BigDecimal m) { this.montoTotal = m; }
    public BigDecimal getMontoSubtotal() { return montoSubtotal; }
    public BigDecimal getMontoImpuesto() { return montoImpuesto; }
    public LocalDateTime getFechaEmision() { return fechaEmision; }
    public ClienteEntity getCliente() { return cliente; }
    public void setCliente(ClienteEntity c) { this.cliente = c; }
    public List<DetalleEntity> getDetalles() { return detalles; }
    public void setDetalles(List<DetalleEntity> d) { this.detalles = d; }
}
