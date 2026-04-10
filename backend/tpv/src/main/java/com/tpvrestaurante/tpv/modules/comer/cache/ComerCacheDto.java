package com.tpvrestaurante.tpv.modules.comer.cache;

import java.time.LocalDateTime;

public class ComerCacheDto {
    private Short mesa;
    private Short nPersonas;
    private LocalDateTime horaTerminado;

    public ComerCacheDto() {}

    public Short getMesa() { return mesa; }
    public void setMesa(Short mesa) { this.mesa = mesa; }
    public Short getnPersonas() { return nPersonas; }
    public void setnPersonas(Short nPersonas) { this.nPersonas = nPersonas; }
    public LocalDateTime getHoraTerminado() { return horaTerminado; }
    public void setHoraTerminado(LocalDateTime horaTerminado) { this.horaTerminado = horaTerminado; }
}
