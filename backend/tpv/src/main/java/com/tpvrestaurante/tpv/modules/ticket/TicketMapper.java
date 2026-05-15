package com.tpvrestaurante.tpv.modules.ticket;

import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class TicketMapper {

    public Map<String, Object> toTicketResponse(List<TicketImpresionDTO> filas) {
        if (filas == null || filas.isEmpty()) return null;

        TicketImpresionDTO p = filas.get(0);

        Map<String, Object> data = new HashMap<>();
        data.put("nombre", p.getNombre());
        data.put("nif", p.getNif());
        data.put("direccion", p.getDireccion());
        data.put("telefono", p.getTelefono());
        data.put("nTicket", p.getNTicket());
        data.put("fecha", p.getFecha());
        data.put("referenciaId", p.getReferenciaId());
        data.put("tipoServicio", p.getTipoServicio());
        data.put("nPersonas", p.getNPersonas());
        data.put("total", p.getTotal());
        data.put("iva", p.getIva());
        data.put("base", p.getBase());
        data.put("cuota", p.getCuota());
        data.put("lugarDetalle", p.getLugarDetalle());
        data.put("notaServicio", p.getNotaServicio());
        data.put("nombreRecoger", p.getNombreRecoger());

        List<Map<String, Object>> detalles = filas.stream().map(f -> {
            Map<String, Object> d = new HashMap<>();
            d.put("ud", f.getUd());
            d.put("precio", f.getPrecio());
            d.put("concepto", f.getConcepto());
            d.put("suma", f.getSuma());
            return d;
        }).toList();

        return Map.of("data", data, "detalles", detalles);
    }
}
