package com.tpvrestaurante.tpv.common.validation.cobrar;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cobros")
public class CobroController {

    private final CobroService cobroService;

    public CobroController(CobroService cobroService) {
        this.cobroService = cobroService;
    }

    @PostMapping
    public ResponseEntity<CobroResponse> procesarCobro(@RequestBody CobroRequest request) {
        CobroResponse response = cobroService.cobrar(
            request.pedido(), 
            request.venta()
        );
        return ResponseEntity.ok(response);
    }

    @PostMapping("/anular/{ventaId}")
    public ResponseEntity<Void> anularVenta(@PathVariable Long ventaId) {
        cobroService.anularVentaPendiente(ventaId);
        return ResponseEntity.ok().build();
    }


    @PostMapping("/registrar-pago")
    public ResponseEntity<Void> registrarPagoFinal(@RequestBody CobroRequest request) {
        cobroService.registrarTransaccionPago(
            request.transaccion(), 
            request.pedido()
        );
        return ResponseEntity.ok().build();
    }
}
