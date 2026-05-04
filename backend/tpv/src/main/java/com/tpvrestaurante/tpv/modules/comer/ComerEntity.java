package com.tpvrestaurante.tpv.modules.comer;

import jakarta.persistence.*;
import java.time.LocalDateTime;

import com.tpvrestaurante.tpv.common.base.BaseEntity;

@Entity
@Table(name = "comer")
public class ComerEntity extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "mesa")
    private Integer mesa;

    @Column(name = "n_personas", nullable = false)
    private Short nPersonas;

    @Column(name = "hora_terminado")
    private LocalDateTime horaTerminado;

    public ComerEntity() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Integer getMesa() { return mesa; }
    public void setMesa(Integer mesa) { this.mesa = mesa; }
    public Short getnPersonas() { return nPersonas; }
    public void setnPersonas(Short nPersonas) { this.nPersonas = nPersonas; }
    public LocalDateTime getHoraTerminado() { return horaTerminado; }
    public void setHoraTerminado(LocalDateTime horaTerminado) { this.horaTerminado = horaTerminado; }
}
