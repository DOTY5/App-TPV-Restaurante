package com.tpvrestaurante.tpv.modules.direccion;

public class DireccionDto {
    private Integer id;
    private Integer calleId;
    private String nombreLugar;
    private String numero;
    private String pisoPuerta;
    private String codigoPostal;
    private String detalles;

    public DireccionDto() {}
    
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public Integer getCalleId() { return calleId; }
    public void setCalleId(Integer calleId) { this.calleId = calleId; }
    public String getNombreLugar() { return nombreLugar; }
    public void setNombreLugar(String nombreLugar) { this.nombreLugar = nombreLugar; }
    public String getNumero() { return numero; }
    public void setNumero(String numero) { this.numero = numero; }
    public String getPisoPuerta() { return pisoPuerta; }
    public void setPisoPuerta(String pisoPuerta) { this.pisoPuerta = pisoPuerta; }
    public String getCodigoPostal() { return codigoPostal; }
    public void setCodigoPostal(String codigoPostal) { this.codigoPostal = codigoPostal; }
    public String getDetalles() { return detalles; }
    public void setDetalles(String detalles) { this.detalles = detalles; }
}

