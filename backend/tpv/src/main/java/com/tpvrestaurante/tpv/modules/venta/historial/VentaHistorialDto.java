package com.tpvrestaurante.tpv.modules.venta.historial;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public interface VentaHistorialDto {
    Long getId();
    String getnTicket();
    String getEstado();
    String getReferenciaId();
    String getTipoServicio();
    BigDecimal getMontoTotal();
    LocalDateTime getFechaEmision();
    BigDecimal getPagoEfectivo();
    BigDecimal getPagoTarjeta();
    BigDecimal getPagoOtro();
    Double getMontoTotalBruto();
    BigDecimal getMontoTotalPagado();
}