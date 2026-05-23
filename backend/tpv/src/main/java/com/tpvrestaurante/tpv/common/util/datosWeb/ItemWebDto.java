package com.tpvrestaurante.tpv.common.util.datosWeb;

public class ItemWebDto {
    private Long productoId;
    private String nombre;
    private Integer cantidad;

    public ItemWebDto() {}

    public ItemWebDto(Long productoId, String nombre, Integer cantidad) {
        this.productoId = productoId;
        this.nombre = nombre;
        this.cantidad = cantidad;
    }

    public Long getProductoId() { return productoId; }
    public void setProductoId(Long productoId) { this.productoId = productoId; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public Integer getCantidad() { return cantidad; }
    public void setCantidad(Integer cantidad) { this.cantidad = cantidad; }
}
