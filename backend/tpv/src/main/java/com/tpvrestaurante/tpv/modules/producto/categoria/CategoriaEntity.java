package com.tpvrestaurante.tpv.modules.producto.categoria;

import com.tpvrestaurante.tpv.modules.producto.ProductoEntity;
import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "categoria")
public class CategoriaEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @Column(name = "nombre")
    private String nombre;
    
    @OneToMany(mappedBy = "categoria")
    private List<ProductoEntity> productos;

    public CategoriaEntity() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public List<ProductoEntity> getProductos() { return productos; }
    public void setProductos(List<ProductoEntity> productos) { this.productos = productos; }
}
