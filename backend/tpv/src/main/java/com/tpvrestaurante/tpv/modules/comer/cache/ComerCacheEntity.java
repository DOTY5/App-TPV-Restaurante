package com.tpvrestaurante.tpv.modules.comer.cache;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "comer_cache")
public class ComerCacheEntity {

    @Id
    @Column(name = "mesa") // PK es el número de mesa directamente
    private Short mesa;

    @Column(name = "n_personas", nullable = false)
    private Short nPersonas;

    @Column(name = "hora_terminado")
    private LocalDateTime horaTerminado;

    public ComerCacheEntity() {}

    public Short getMesa() { return mesa; }
    public void setMesa(Short mesa) { this.mesa = mesa; }
    public Short getnPersonas() { return nPersonas; }
    public void setnPersonas(Short nPersonas) { this.nPersonas = nPersonas; }
    public LocalDateTime getHoraTerminado() { return horaTerminado; }
    public void setHoraTerminado(LocalDateTime horaTerminado) { this.horaTerminado = horaTerminado; }
}
