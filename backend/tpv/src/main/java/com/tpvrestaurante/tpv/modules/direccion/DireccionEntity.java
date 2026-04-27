package com.tpvrestaurante.tpv.modules.direccion;

import com.tpvrestaurante.tpv.common.base.BaseEntity;
import com.tpvrestaurante.tpv.modules.calle.CalleEntity;
import jakarta.persistence.*;

@Entity
@Table(name = "direccion")
public class DireccionEntity extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "calle_id", nullable = false)
    private CalleEntity calle;

    @Column(name = "nombre_lugar", length = 45)
    private String nombreLugar;

    @Column(name = "numero", length = 10)
    private String numero;

    @Column(name = "piso_puerta", length = 10)
    private String pisoPuerta;

    @Column(name = "codigo_postal", length = 10)
    private String codigoPostal;

    @Column(name = "detalles", length = 255)
    private String detalles;
    

    public DireccionEntity() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public CalleEntity getCalle() { return calle; }
    public void setCalle(CalleEntity calle) { this.calle = calle; }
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
