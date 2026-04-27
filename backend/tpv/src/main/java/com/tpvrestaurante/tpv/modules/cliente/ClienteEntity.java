package com.tpvrestaurante.tpv.modules.cliente;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import org.hibernate.annotations.CreationTimestamp;

import com.tpvrestaurante.tpv.common.base.BaseEntity;

@Entity
@Table(name = "cliente")
public class ClienteEntity extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @Column(name = "nombre_fiscal", nullable = false, length = 100)
    private String nombreFiscal;

    @Column(name = "nif", nullable = false, length = 20)
    private String nif;

    @Column(name = "direccion_fiscal", length = 150)
    private String direccionFiscal;

    @Column(name = "telefono", length = 45)
    private String telefono;

    @Column(name = "email", length = 45)
    private String email;

    @CreationTimestamp
    @Column(name = "registro", updatable = false)
    private LocalDateTime registro;

    public ClienteEntity() {}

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
}
