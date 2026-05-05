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
    public ResponseEntity<Void> procesarCobro(@RequestBody CobroRequest request) {
        cobroService.cobrar(
            request.pedido(), 
            request.venta(), 
            request.transaccion()
        );
        return ResponseEntity.ok().build();
    }
}
