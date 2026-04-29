package com.tpvrestaurante.tpv.modules.pedido.join;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public interface PedidoDetalleDTO {
    Long getPedidoId();
    LocalDateTime getFecha();
    String getTipoServicio();
    String getReferenciaId();
    Long getLineaId();
    Integer getProductoId();
    String getNombreProducto();
    Integer getCantidad();
    BigDecimal getPrecioUnitario();
    BigDecimal getSubtotal();
}
