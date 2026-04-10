package com.tpvrestaurante.tpv.modules.cliente;

import java.time.LocalDateTime;

public class ClienteDto {
    private Integer id;
    private String nombreFiscal;
    private String nif;
    private String direccionFiscal;
    private String telefono;
    private String email;
    private LocalDateTime registro;

    public ClienteDto() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getNombreFiscal() { return nombreFiscal; }
    public void setNombreFiscal(String nombreFiscal) { this.nombreFiscal = nombreFiscal; }
    public String getNif() { return nif; }
    public void setNif(String nif) { this.nif = nif; }
    public String getDireccionFiscal() { return direccionFiscal; }
    public void setDireccionFiscal(String direccionFiscal) { this.direccionFiscal = direccionFiscal; }
    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public LocalDateTime getRegistro() { return registro; }
    public void setRegistro(LocalDateTime registro) { this.registro = registro; }
}
