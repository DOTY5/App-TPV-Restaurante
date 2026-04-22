package com.tpvrestaurante.tpv.modules.venta.historial;

import java.math.BigDecimal;

public interface VentaResumenMensualDto {
    Integer getAnio();
    Integer getMesNum();
    Long getCantidadTickets();
    BigDecimal getTotalEfectivo();
    BigDecimal getTotalTarjeta();
    BigDecimal getTotalOtro();
    BigDecimal getTotalPagado();
    BigDecimal getTotalBruto();
}
