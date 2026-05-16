package com.tpvrestaurante.tpv.modules.ticket;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public interface TicketImpresionDTO {
    String getNombre();
    String getNif();
    String getDireccion();
    String getTelefono();
    String getNTicket();
    String getLugarDetalle();
    String getNotaServicio();
    String getNombreRecoger();
    LocalDateTime getFecha();
    String getReferenciaId();
    String getTipoServicio();
    Integer getNPersonas();
    Integer getUd();
    BigDecimal getPrecio();
    String getConcepto();
    BigDecimal getSuma();
    BigDecimal getTotal();
    BigDecimal getIva();
    BigDecimal getBase();
    BigDecimal getCuota();
}
