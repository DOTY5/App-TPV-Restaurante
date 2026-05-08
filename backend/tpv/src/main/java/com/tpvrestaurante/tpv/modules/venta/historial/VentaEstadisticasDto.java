package com.tpvrestaurante.tpv.modules.venta.historial;

import java.math.BigDecimal;

public interface VentaEstadisticasDto {
    Long getTotalPedidos();
    BigDecimal getMontoAcumulado();
}
