package com.tpvrestaurante.tpv.modules.detalle.cache.join;

import java.math.BigDecimal;

public interface PedidoDetalleCacheDTO {
    String getTipoServicio();
    String getReferenciaId();
    Integer getProductoId();
    String getCodigo();
    String getNombreProducto();
    Integer getCantidad();
    BigDecimal getPrecioUnitario();
    BigDecimal getDescuento();
    BigDecimal getSubtotal();
}
