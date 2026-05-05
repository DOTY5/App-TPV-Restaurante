package com.tpvrestaurante.tpv.modules.detalle.cache;

import java.io.Serializable;
import java.math.BigDecimal; // Importante usar BigDecimal para moneda
import java.util.Objects;

public class DetalleCacheId implements Serializable {
    private String referenciaId;
    private Integer productoId;
    private BigDecimal precioUnitario;

    public DetalleCacheId() {}

    public DetalleCacheId(String referenciaId, Integer productoId, BigDecimal precioUnitario) {
        this.referenciaId = referenciaId;
        this.productoId = productoId;
        this.precioUnitario = precioUnitario;
    }

    public String getReferenciaId() { return referenciaId; }
    public void setReferenciaId(String referenciaId) { this.referenciaId = referenciaId; }
    public Integer getProductoId() { return productoId; }
    public void setProductoId(Integer productoId) { this.productoId = productoId; }
    public BigDecimal getPrecioUnitario() { return precioUnitario; }
    public void setPrecioUnitario(BigDecimal precioUnitario) { this.precioUnitario = precioUnitario; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof DetalleCacheId that)) return false;
        return Objects.equals(referenciaId, that.referenciaId) && 
               Objects.equals(productoId, that.productoId) &&
               (precioUnitario != null && that.precioUnitario != null && 
                precioUnitario.compareTo(that.precioUnitario) == 0);
    }

    @Override
    public int hashCode() {
        return Objects.hash(
            referenciaId, 
            productoId, 
            precioUnitario != null ? precioUnitario.stripTrailingZeros() : null
        );
    }

}
