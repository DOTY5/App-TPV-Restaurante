package com.tpvrestaurante.tpv.modules.pedido;

import com.tpvrestaurante.tpv.common.base.TipoServicio;
import com.tpvrestaurante.tpv.modules.detalle.DetalleDto;
import java.time.LocalDateTime;
import java.util.List;

public class PedidoDto {
    private Long id;
    private Integer usuarioId;
    private TipoServicio tipoServicio;
    private String referenciaId;
    private LocalDateTime fecha;
    private List<DetalleDto> detalles;

    public PedidoDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Integer getUsuarioId() { return usuarioId; }
    public void setUsuarioId(Integer usuarioId) { this.usuarioId = usuarioId; }
    public TipoServicio getTipoServicio() { return tipoServicio; }
    public void setTipoServicio(TipoServicio tipoServicio) { this.tipoServicio = tipoServicio; }
    public String getReferenciaId() { return referenciaId; }
    public void setReferenciaId(String referenciaId) { this.referenciaId = referenciaId; }
    public LocalDateTime getFecha() { return fecha; }
    public void setFecha(LocalDateTime fecha) { this.fecha = fecha; }
    public List<DetalleDto> getDetalles() { return detalles; }
    public void setDetalles(List<DetalleDto> detalles) { this.detalles = detalles; }
}
