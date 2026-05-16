package com.tpvrestaurante.tpv.common.validation.cobrar;

public record CobroResponse(
    Long pedidoId,
    Long ventaId,
    String nTicket
) {}
