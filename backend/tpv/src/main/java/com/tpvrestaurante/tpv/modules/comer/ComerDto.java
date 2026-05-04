package com.tpvrestaurante.tpv.modules.comer;

import java.time.LocalDateTime;

public class ComerDto {
    private Long id;
    private Integer mesa;
    private Short nPersonas;
    private LocalDateTime horaTerminado;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Integer getMesa() { return mesa; }
    public void setMesa(Integer mesa) { this.mesa = mesa; }
    public Short getnPersonas() { return nPersonas; }
    public void setnPersonas(Short nPersonas) { this.nPersonas = nPersonas; }
    public LocalDateTime getHoraTerminado() { return horaTerminado; }
    public void setHoraTerminado(LocalDateTime horaTerminado) { this.horaTerminado = horaTerminado; }
}
