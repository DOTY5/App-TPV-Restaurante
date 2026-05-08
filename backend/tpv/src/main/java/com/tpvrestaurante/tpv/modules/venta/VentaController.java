package com.tpvrestaurante.tpv.modules.venta;

import org.springframework.web.bind.annotation.*;

import com.tpvrestaurante.tpv.modules.venta.historial.VentaEstadisticasDto;
import com.tpvrestaurante.tpv.modules.venta.historial.VentaHistorialDto;
import com.tpvrestaurante.tpv.modules.venta.historial.VentaResumenMensualDto;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/ventas")
public class VentaController {

    private final VentaService ventaService;

    public VentaController(VentaService vs) {
        this.ventaService = vs;
    }

    @GetMapping("/estadisticas/{ref}")
    public VentaEstadisticasDto getEstadisticas(@PathVariable String ref) {
        return ventaService.getEstadisticasReferencia(ref);
    }
    
    @GetMapping("/reporte/dia") 
    public List<VentaHistorialDto> getDia() {
        return ventaService.getHistorialDia();
    }

    @GetMapping("/reporte/mes")
    public List<VentaHistorialDto> getMes() {
        return ventaService.getHistorialMes();
    }

    @GetMapping("/reporte/agrupado")
    public List<VentaResumenMensualDto> getHistorialAgrupado() {
        return ventaService.getHistorialAgrupado();
    }

    @GetMapping("/reporte/rango")
    public List<VentaHistorialDto> getPorRango(
        @RequestParam LocalDateTime inicio, 
        @RequestParam LocalDateTime fin) {
        return ventaService.getHistorialRango(inicio, fin);
    }


    @GetMapping("/reporte/historial")
    public List<VentaHistorialDto> getHistorial() {
        return ventaService.getHistorial();
    }

    @GetMapping
    public List<VentaDto> getAll() {
        return ventaService.findAll();
    }

    @GetMapping("/{id}")
    public VentaDto getById(@PathVariable Long id) {
        return ventaService.findById(id);
    }

    @PostMapping
    public VentaDto save(@RequestBody VentaDto dto) {
        return ventaService.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        ventaService.delete(id);
    }
}
