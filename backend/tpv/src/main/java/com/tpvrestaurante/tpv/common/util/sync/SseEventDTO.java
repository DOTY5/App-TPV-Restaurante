package com.tpvrestaurante.tpv.common.util.sync;

public class SseEventDTO {
    private String tipoEntidad;
    private String accion;
    private String datosJson;

    public SseEventDTO() {}
    
    public SseEventDTO(String tipoEntidad, String accion, String datosJson) {
        this.tipoEntidad = tipoEntidad;
        this.accion = accion;
        this.datosJson = datosJson;
    }
    public String getTipoEntidad() { return tipoEntidad; }
    public void setTipoEntidad(String tipoEntidad) { this.tipoEntidad = tipoEntidad; }
    public String getAccion() { return accion; }
    public void setAccion(String accion) { this.accion = accion; }
    public String getDatosJson() { return datosJson; }
    public void setDatosJson(String datosJson) { this.datosJson = datosJson; }
}
