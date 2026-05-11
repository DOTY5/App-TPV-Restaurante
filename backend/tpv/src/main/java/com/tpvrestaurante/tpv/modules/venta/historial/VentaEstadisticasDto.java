package com.tpvrestaurante.tpv.modules.venta.historial;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public interface VentaEstadisticasDto {
    Long getTotalPedidos();
    BigDecimal getMontoAcumulado();
    LocalDateTime getUltimoPedido();
}
