package com.tpvrestaurante.tpv.common.util.datosWeb;

import java.util.List;

public class PedidoWebImportDto {
    private Long idPedidoWeb;
    private Long clienteIdWeb;
    private String nombreCliente;
    private List<ItemWebDto> items;

    public PedidoWebImportDto() {}

    public Long getIdPedidoWeb() { return idPedidoWeb; }
    public void setIdPedidoWeb(Long idPedidoWeb) { this.idPedidoWeb = idPedidoWeb; }
    public Long getClienteIdWeb() { return clienteIdWeb; }
    public void setClienteIdWeb(Long clienteIdWeb) { this.clienteIdWeb = clienteIdWeb; }
    public String getNombreCliente() { return nombreCliente; }
    public void setNombreCliente(String nombreCliente) { this.nombreCliente = nombreCliente; }
    public List<ItemWebDto> getItems() { return items; }
    public void setItems(List<ItemWebDto> items) { this.items = items; }
}
