package com.tpvrestaurante.tpv.common.util.datosWeb;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/tpv/transferencia")
public class TransferenciaCarritoController {

    private final TransferenciaCarritoService transferenciaService;

    public TransferenciaCarritoController(TransferenciaCarritoService transferenciaService) {
        this.transferenciaService = transferenciaService;
    }

    @PostMapping("/importar")
    public ResponseEntity<String> importarCarrito() {
        try {
            transferenciaService.procesarYTransferir();
            return ResponseEntity.ok("Pedidos de la web sincronizados correctamente en el TPV.");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error en la transferencia: " + e.getMessage());
        }
    }
}
