package com.tpvrestaurante.tpv.modules.detalle.cache;

import java.io.Serializable;
import java.util.Objects;

public class DetalleCacheId implements Serializable {
    private String referenciaId;
    private Integer productoId;

    public DetalleCacheId() {}

    public DetalleCacheId(String referenciaId, Integer productoId) {
        this.referenciaId = referenciaId;
        this.productoId = productoId;
    }

    public String getReferenciaId() { return referenciaId; }
    public void setReferenciaId(String referenciaId) { this.referenciaId = referenciaId; }
    public Integer getProductoId() { return productoId; }
    public void setProductoId(Integer productoId) { this.productoId = productoId; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof DetalleCacheId that)) return false;
        return Objects.equals(referenciaId, that.referenciaId) && 
               Objects.equals(productoId, that.productoId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(referenciaId, productoId);
    }
}
