package com.tpvrestaurante.tpv.common.util.datosWeb;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.tpvrestaurante.tpv.modules.detalle.cache.DetalleCacheRepository;
import com.tpvrestaurante.tpv.modules.detalle.cache.DetalleCacheEntity;
import com.tpvrestaurante.tpv.modules.recoger.cache.RecogerCacheRepository;
import com.tpvrestaurante.tpv.modules.producto.ProductoRepository; 
import com.tpvrestaurante.tpv.modules.producto.ProductoEntity;
import com.tpvrestaurante.tpv.common.base.TipoServicio;

import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.ResponseEntity;
import jakarta.transaction.Transactional;
import java.util.List;
import java.util.Map;

@Service
public class TransferenciaCarritoService {

    private final RecogerCacheRepository recogerRepo;
    private final DetalleCacheRepository detalleRepo;
    private final ProductoRepository productoRepo;
    private final RestClient restClient;

    public TransferenciaCarritoService(RecogerCacheRepository recRepo, 
                                       DetalleCacheRepository detalleRepo,
                                       ProductoRepository productoRepo) {
        this.recogerRepo = recRepo;
        this.detalleRepo = detalleRepo;
        this.productoRepo = productoRepo;
        this.restClient = RestClient.create(); 
    }

    @Transactional
    public void procesarYTransferir() {
        String baseWebUrl = "http://localhost:8081";

        Map<String, String> loginBody = new java.util.HashMap<>();
        loginBody.put("email", "acd@mail.com");
        loginBody.put("contrasena", "acd");

        ResponseEntity<Void> loginResponse = restClient.post()
            .uri(baseWebUrl + "/api/auth/login-custom") 
            .contentType(org.springframework.http.MediaType.APPLICATION_JSON) 
            .body(loginBody)
            .retrieve()
            .toBodilessEntity();

        List<String> cookies = loginResponse.getHeaders().get("Set-Cookie");
        if (cookies == null || cookies.isEmpty()) {
            throw new RuntimeException("No se recibió cookie de sesión desde el servidor web.");
        }
        String jSessionIdCookie = cookies.get(0).split(";")[0];

        List<Long> pedidosPendientesIds = restClient.get()
            .uri(baseWebUrl + "/api/pedidos/interno/pendientes")
            .header("Cookie", jSessionIdCookie)
            .retrieve()
            .body(new ParameterizedTypeReference<List<Long>>() {});

        if (pedidosPendientesIds == null || pedidosPendientesIds.isEmpty()) {
            System.out.println("Sincronización: No hay pedidos nuevos en la Web.");
            return; 
        }

        for (Long pedidoId : pedidosPendientesIds) {
            
            String referenciaId = pedidoId.toString(); 
            TipoServicio tipoServicio = TipoServicio.RECOGER; 
            String nombreCliente = "Cliente Web - Pedido #" + referenciaId;
            Integer nTicket = pedidoId.intValue(); 

            List<PedidoWebImportDto> datosImportados = restClient.get()
                .uri(baseWebUrl + "/api/pedidos/interno/detalles/{pedidoId}", pedidoId)
                .header("Cookie", jSessionIdCookie)
                .retrieve()
                .body(new ParameterizedTypeReference<List<PedidoWebImportDto>>() {});

            if (datosImportados == null || datosImportados.isEmpty()) {
                continue; 
            }

            for (PedidoWebImportDto pedidoWeb : datosImportados) {
                if (pedidoWeb.getNombreCliente() != null) {
                    nombreCliente = pedidoWeb.getNombreCliente();
                }
                if (pedidoWeb.getItems() != null) {
                    
                    for (ItemWebDto item : pedidoWeb.getItems()) {
                        
                        ProductoEntity productoLocal = productoRepo.findById(item.getProductoId().intValue()).orElse(null);
                        
                        if (productoLocal == null) {
                            System.err.println("Sincronización: El producto con ID " + item.getProductoId() + " no existe en el TPV.");
                            continue; 
                        }

                        DetalleCacheEntity nuevaFilaCache = new DetalleCacheEntity();
                        nuevaFilaCache.setReferenciaId(referenciaId);
                        nuevaFilaCache.setTipoServicio(tipoServicio);
                        nuevaFilaCache.setProductoId(productoLocal.getId());
                        nuevaFilaCache.setCodigo(productoLocal.getCodigo()); 
                        nuevaFilaCache.setNombreProducto(productoLocal.getNombre()); 
                        nuevaFilaCache.setCantidad(item.getCantidad()); 
                        nuevaFilaCache.setPrecioUnitario(productoLocal.getPrecio());

                        detalleRepo.save(nuevaFilaCache);
                    }
                }
            }

            if (TipoServicio.RECOGER.equals(tipoServicio)) {
                recogerRepo.meterRecogerCabecera(nTicket, nombreCliente);
            }

            try {
                restClient.put()
                    .uri(baseWebUrl + "/api/pedidos/interno/actualizar-estado/{pedidoId}", pedidoId)
                    .header("Cookie", jSessionIdCookie)
                    .retrieve()
                    .toBodilessEntity();
                    
                System.out.println("Sincronización: Pedido #" + pedidoId + " procesado y confirmado con éxito.");
            } catch (Exception e) {
                System.err.println("Error al actualizar el estado del pedido en la web: " + e.getMessage());
            }
        }
    }
}
