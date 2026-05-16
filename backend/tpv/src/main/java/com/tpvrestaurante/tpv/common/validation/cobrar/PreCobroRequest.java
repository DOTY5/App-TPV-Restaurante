package com.tpvrestaurante.tpv.common.validation.cobrar;

import com.tpvrestaurante.tpv.modules.pedido.PedidoDto;
import com.tpvrestaurante.tpv.modules.venta.VentaDto;

public record PreCobroRequest(
    PedidoDto pedido,
    VentaDto venta
) {}
