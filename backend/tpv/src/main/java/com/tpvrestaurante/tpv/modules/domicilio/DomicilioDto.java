package com.tpvrestaurante.tpv.modules.domicilio;

import java.time.LocalDateTime;

public class DomicilioDto {
    private Long id;
    private String telefono;
    private Integer direccionId;
    private LocalDateTime horaDeseada;
    private String detalles;

    public DomicilioDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }
    public Integer getDireccionId() { return direccionId; }
    public void setDireccionId(Integer direccionId) { this.direccionId = direccionId; }
    public LocalDateTime getHoraDeseada() { return horaDeseada; }
    public void setHoraDeseada(LocalDateTime horaDeseada) { this.horaDeseada = horaDeseada; }
    public String getDetalles() { return detalles; }
    public void setDetalles(String detalles) { this.detalles = detalles; }
}
