package com.tpvrestaurante.tpv.common.validation.cobrar;


import com.tpvrestaurante.tpv.modules.pedido.PedidoDto;
import com.tpvrestaurante.tpv.modules.transaccion.TransaccionDto;
import com.tpvrestaurante.tpv.modules.venta.VentaDto;

public record CobroRequest(
    PedidoDto pedido,
    VentaDto venta,
    TransaccionDto transaccion
) {}
