package com.tpvrestaurante.tpv.modules.detalle.cache;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Objects;

import com.tpvrestaurante.tpv.common.base.TipoServicio;


public class DetalleCacheId implements Serializable {
    private String referenciaId;
    private TipoServicio tipoServicio;
    private Integer productoId;
    private BigDecimal precioUnitario;

    public DetalleCacheId() {}

    public DetalleCacheId(String referenciaId, TipoServicio tipoServicio, Integer productoId, BigDecimal precioUnitario) {
        this.referenciaId = referenciaId;
        this.tipoServicio = tipoServicio;
        this.productoId = productoId;
        this.precioUnitario = precioUnitario;
    }

    public String getReferenciaId() { return referenciaId; }
    public void setReferenciaId(String referenciaId) { this.referenciaId = referenciaId; }
    public TipoServicio getTipoServicio() { return tipoServicio; }
    public void setTipoServicio(TipoServicio tipoServicio) { this.tipoServicio = tipoServicio; }
    public Integer getProductoId() { return productoId; }
    public void setProductoId(Integer productoId) { this.productoId = productoId; }
    public BigDecimal getPrecioUnitario() { return precioUnitario; }
    public void setPrecioUnitario(BigDecimal precioUnitario) { this.precioUnitario = precioUnitario; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof DetalleCacheId that)) return false;
        return Objects.equals(referenciaId, that.referenciaId) && 
               tipoServicio == that.tipoServicio && // Comparación de Enum
               Objects.equals(productoId, that.productoId) &&
               (precioUnitario != null && that.precioUnitario != null && 
                precioUnitario.compareTo(that.precioUnitario) == 0);
    }

    @Override
    public int hashCode() {
        return Objects.hash(
            referenciaId, 
            tipoServicio, // Añadido al hash
            productoId, 
            precioUnitario != null ? precioUnitario.stripTrailingZeros() : null
        );
    }

}
