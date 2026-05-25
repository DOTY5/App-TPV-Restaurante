package com.tpvrestaurante.tpv.common.util.sync;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.boot.web.context.WebServerInitializedEvent; // 🔥 IMPORTACIÓN NUEVA
import org.springframework.context.event.EventListener;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.Disposable;
import reactor.core.publisher.Flux;

import jakarta.annotation.PostConstruct;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class SseClientService {

    @Value("${app.sync.web-central-url:http://localhost:8081}")
    private String webCentralBaseUrl;

    private String localTpvBaseUrl;
    private WebClient webClientWebCentral;
    private WebClient webClientLocal;
    private final ObjectMapper objectMapper = new ObjectMapper();
    private Disposable sseSubscription = null;

    @PostConstruct
    public void initWebClients() {
        this.webClientWebCentral = WebClient.create(webCentralBaseUrl);
        this.webClientLocal = WebClient.create();
    }

    @EventListener(WebServerInitializedEvent.class)
    public void capturarPuertoDinamico(WebServerInitializedEvent event) {
        int puertoReal = event.getWebServer().getPort();
        this.localTpvBaseUrl = "http://localhost:" + puertoReal;
    }

    @EventListener(ApplicationReadyEvent.class)
    public void iniciarSincronizacionAlEstarListo() {
        System.out.println("🚀 Aplicación TPV completamente desplegada.");
        System.out.println("   - URL Local de Reenvío Auto-descubierta: " + localTpvBaseUrl);
        System.out.println("   - URL de Web Central: " + webCentralBaseUrl);
        
        obtenerCookieYConectar();
    }

    private synchronized void obtenerCookieYConectar() {
        if (sseSubscription != null && !sseSubscription.isDisposed()) {
            sseSubscription.dispose();
        }

        Map<String, String> loginBody = new HashMap<>();
        loginBody.put("email", "acd@mail.com");
        loginBody.put("contrasena", "acd");

        webClientWebCentral.post()
                .uri("/api/auth/login-custom")
                .contentType(MediaType.APPLICATION_JSON)
                .bodyValue(loginBody)
                .retrieve()
                .toBodilessEntity()
                .subscribe(
                    response -> {
                        List<String> cookies = response.getHeaders().get("Set-Cookie");
                        if (cookies != null && !cookies.isEmpty()) {
                            String jSessionIdCookie = cookies.get(0).split(";")[0];
                            System.out.println("🔐 Autenticación exitosa con Web Central. Abriendo canal SSE...");
                            conectarYEscuchar(jSessionIdCookie);
                        } else {
                            System.err.println("❌ Sincronización desactivada: No se recibió cookie de sesión.");
                            forzarReintentoPlanificado();
                        }
                    },
                    error -> {
                        System.err.println("❌ Falló el login en la Web Central: " + error.getMessage() + ". Reintentando ciclo en 5s...");
                        forzarReintentoPlanificado();
                    }
                );
    }

    private void conectarYEscuchar(String cookieSesion) {
        javafx.concurrent.Task<Void> tareaSincronizacion = new javafx.concurrent.Task<Void>() {
            @Override
            protected Void call() throws Exception {
                Flux<String> eventStream = webClientWebCentral.get()
                        .uri(uriBuilder -> uriBuilder
                                .path("/api/sync/stream")
                                .queryParam("tpvId", "TPV_LOCAL_01")
                                .build())
                        .accept(MediaType.TEXT_EVENT_STREAM)
                        .header("Cookie", cookieSesion) 
                        .retrieve()
                        .bodyToFlux(String.class);

                sseSubscription = eventStream.subscribe(
                    jsonTexto -> {
                        try {
                            SseEventDTO evento = objectMapper.readValue(jsonTexto, SseEventDTO.class);
                            if (evento != null) {
                                redirigirALocalViaPost(evento);
                            }
                        } catch (Exception e) {
                            System.out.println("ℹ️ Mensaje SSE Recibido: " + jsonTexto);
                        }
                    },
                    error -> {
                        System.err.println("🔌 Canal SSE cerrado por caída del servidor (" + error.getMessage() + "). Reiniciando sesión...");
                        obtenerCookieYConectar();
                    },
                    () -> {
                        System.out.println("🏁 Flujo SSE finalizado por el servidor. Solicitando nueva conexión...");
                        obtenerCookieYConectar();
                    }
                );
                
                return null;
            }
        };

        Thread hiloTask = new Thread(tareaSincronizacion);
        hiloTask.setDaemon(true);
        hiloTask.setName("JavaFX-Task-SSE");
        hiloTask.start();
    }

    private void forzarReintentoPlanificado() {
        new Thread(() -> {
            try {
                Thread.sleep(5000);
                obtenerCookieYConectar();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }).start();
    }

    private void redirigirALocalViaPost(SseEventDTO evento) {
        String endpointLocal = "";
        if ("PRODUCTO".equals(evento.getTipoEntidad())) {
            endpointLocal = "/api/productos";
        }

        if (endpointLocal.isEmpty()) return;

        if ("GUARDADO".equals(evento.getAccion())) {
            try {
                Map<String, Object> datosMapeados = objectMapper.readValue(evento.getDatosJson(), new com.fasterxml.jackson.core.type.TypeReference<Map<String, Object>>() {});
                
                if (datosMapeados.get("id") != null) {
                    datosMapeados.put("id", Integer.valueOf(datosMapeados.get("id").toString()));
                }
                datosMapeados.put("estado", true);
                
                Map<String, Object> categoriaEstructura = new HashMap<>();
                categoriaEstructura.put("id", 1); 
                datosMapeados.put("categoria", categoriaEstructura);

                this.webClientLocal.post()
                        .uri(localTpvBaseUrl + endpointLocal) 
                        .contentType(MediaType.APPLICATION_JSON)
                        .header("X-Sincronizacion", "true") 
                        .bodyValue(datosMapeados)
                        .retrieve()
                        .bodyToMono(String.class)
                        .subscribe(
                            response -> System.out.println("✅ Sincronización Web->TPV completada con éxito."),
                            error -> System.err.println("❌ El controlador local rechazó el producto: " + error.getMessage())
                        );
            } catch (Exception e) {
                System.err.println("❌ Error al adaptar el JSON: " + e.getMessage());
            }
        } 
        else if ("ELIMINADO".equals(evento.getAccion())) {
            String idEliminar = evento.getDatosJson().replaceAll("\"", "");
            this.webClientLocal.delete()
                    .uri(localTpvBaseUrl + endpointLocal + "/" + idEliminar)
                    .retrieve()
                    .bodyToMono(Void.class)
                    .subscribe(
                        success -> System.out.println("✅ Sincronización de eliminación completada."),
                        error -> System.err.println("❌ El TPV local rechazó la eliminación: " + error.getMessage())
                    );
        }
    }
}
