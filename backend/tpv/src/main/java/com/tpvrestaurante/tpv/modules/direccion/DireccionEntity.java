package com.tpvrestaurante.tpv.modules.direccion;

import com.tpvrestaurante.tpv.modules.direccion.calle.CalleEntity;

import jakarta.persistence.*;

@Entity
@Table(name = "direccion")
public class DireccionEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "calle_id")
    private CalleEntity calle;

    @Column(name = "nombre_lugar")
    private String nombreLugar;

    @Column(name = "numero")
    private String numero;

    @Column(name = "piso_puerta")
    private String pisoPuerta;

    @Column(name = "codigo_postal")
    private String codigoPostal;

    public DireccionEntity() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public CalleEntity getCalle() { return calle; }
    public void setCalle(CalleEntity c) { this.calle = c; }
    public String getNombreLugar() { return nombreLugar; }
    public void setNombreLugar(String n) { this.nombreLugar = n; }
    public String getNumero() { return numero; }
    public void setNumero(String n) { this.numero = n; }
    public String getPisoPuerta() { return pisoPuerta; }
    public void setPisoPuerta(String p) { this.pisoPuerta = p; }
    public String getCodigoPostal() { return codigoPostal; }
    public void setCodigoPostal(String c) { this.codigoPostal = c; }
}
