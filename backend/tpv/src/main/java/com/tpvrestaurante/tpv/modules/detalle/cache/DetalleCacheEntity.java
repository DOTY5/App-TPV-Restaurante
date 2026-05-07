package com.tpvrestaurante.tpv.modules.detalle.cache;

import jakarta.persistence.*;
import java.io.Serializable;
import java.math.BigDecimal;

import com.tpvrestaurante.tpv.common.base.BaseEntity;
import com.tpvrestaurante.tpv.common.base.TipoServicio;

@Entity
@Table(name = "pedido_detalle_cache")
@IdClass(DetalleCacheId.class)
public class DetalleCacheEntity extends BaseEntity implements Serializable {

    @Id
    @Column(name = "referencia_id", length = 20)
    private String referenciaId;

    @Id
    @Enumerated(EnumType.STRING)
    @Column(name = "tipo_servicio", nullable = false)
    private TipoServicio tipoServicio;

    @Id
    @Column(name = "producto_id")
    private Integer productoId; 

    @Column(name = "codigo", length = 10)
    private String codigo;

    @Column(name = "nombre_producto", nullable = false, length = 45)
    private String nombreProducto;

    @Column(nullable = false)
    private Integer cantidad;

    @Id
    @Column(name = "precio_unitario", nullable = false, precision = 10, scale = 2)
    private BigDecimal precioUnitario;

    @Column(precision = 10, scale = 2)
    private BigDecimal descuento = BigDecimal.ZERO;

    @Column(name = "subtotal", insertable = false, updatable = false)
    private BigDecimal subtotal;

    public DetalleCacheEntity() {}

    public String getReferenciaId() { return referenciaId; }
    public void setReferenciaId(String referenciaId) { this.referenciaId = referenciaId; }
    public TipoServicio getTipoServicio() { return tipoServicio; }
    public void setTipoServicio(TipoServicio tipoServicio) { this.tipoServicio = tipoServicio; }
    public Integer getProductoId() { return productoId; }
    public void setProductoId(Integer productoId) { this.productoId = productoId; }
    public String getCodigo() { return codigo; }
    public void setCodigo(String codigo) { this.codigo = codigo; }
    public String getNombreProducto() { return nombreProducto; }
    public void setNombreProducto(String nombreProducto) { this.nombreProducto = nombreProducto; }
    public Integer getCantidad() { return cantidad; }
    public void setCantidad(Integer cantidad) { this.cantidad = cantidad; }
    public BigDecimal getPrecioUnitario() { return precioUnitario; }
    public void setPrecioUnitario(BigDecimal precioUnitario) { this.precioUnitario = precioUnitario; }
    public BigDecimal getDescuento() { return descuento; }
    public void setDescuento(BigDecimal descuento) { this.descuento = descuento; }
    public BigDecimal getSubtotal() { return subtotal; }
    public void setSubtotal(BigDecimal subtotal) { this.subtotal = subtotal; }
}
