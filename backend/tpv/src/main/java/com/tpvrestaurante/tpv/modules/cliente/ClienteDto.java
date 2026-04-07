package com.tpvrestaurante.tpv.modules.cliente;

import java.time.LocalDateTime;

public class ClienteDto {
    private Integer id;
    private String nombre;
    private String telefono;
    private String factura;
    private LocalDateTime registro;

    public ClienteDto() {}
    
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }
    public String getFactura() { return factura; }
    public void setFactura(String factura) { this.factura = factura; }
    public LocalDateTime getRegistro() { return registro; }
    public void setRegistro(LocalDateTime registro) { this.registro = registro; }
}
