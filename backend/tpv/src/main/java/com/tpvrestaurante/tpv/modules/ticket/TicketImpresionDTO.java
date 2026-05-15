package com.tpvrestaurante.tpv.modules.ticket;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public interface TicketImpresionDTO {
    // Cabecera (Tabla empresa)
    String getNombre();
    String getNif();
    String getDireccion();
    String getTelefono();

    // Datos Servicio (Tablas venta/pedido)
    String getNTicket();
    LocalDateTime getFecha();
    String getReferenciaId();
    String getTipoServicio();
    Integer getNPersonas();

    // Líneas (Conceptos)
    Integer getUd();
    BigDecimal getPrecio();
    String getConcepto();
    BigDecimal getSuma();

    // Totales (Tabla venta)
    BigDecimal getTotal();
    BigDecimal getIva();
    BigDecimal getBase();
    BigDecimal getCuota();

    String getLugarDetalle();
    String getNotaServicio();
    String getNombreRecoger();
}
