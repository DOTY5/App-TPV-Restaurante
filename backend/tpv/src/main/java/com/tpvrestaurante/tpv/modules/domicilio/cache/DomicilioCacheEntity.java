package com.tpvrestaurante.tpv.modules.domicilio.cache;

import com.tpvrestaurante.tpv.modules.direccion.DireccionEntity;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "domicilio_cache")
public class DomicilioCacheEntity {

    @Id
    @Column(name = "telefono", length = 20)
    private String telefono;

    @ManyToOne(fetch = FetchType.LAZY, optional = true)
    @JoinColumn(name = "direccion_id", nullable = true)
    private DireccionEntity direccion;

    @Column(name = "hora_deseada")
    private LocalDateTime horaDeseada;

    @Column(length = 255)
    private String detalles;

    @Column(name = "pedido_id")
    private Long pedidoId;

    @Column(name = "venta_id")
    private Long ventaId;

    public DomicilioCacheEntity() {}

    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }
    public DireccionEntity getDireccion() { return direccion; }
    public void setDireccion(DireccionEntity direccion) { this.direccion = direccion; }
    public LocalDateTime getHoraDeseada() { return horaDeseada; }
    public void setHoraDeseada(LocalDateTime horaDeseada) { this.horaDeseada = horaDeseada; }
    public String getDetalles() { return detalles; }
    public void setDetalles(String detalles) { this.detalles = detalles; }
    public Long getPedidoId() { return pedidoId; }
    public void setPedidoId(Long pedidoId) { this.pedidoId = pedidoId; }
    public Long getVentaId() { return ventaId; }
    public void setVentaId(Long ventaId) { this.ventaId = ventaId; }
}
