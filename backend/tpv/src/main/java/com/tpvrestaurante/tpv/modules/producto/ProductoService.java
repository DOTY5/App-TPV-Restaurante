package com.tpvrestaurante.tpv.modules.producto;

import java.util.List;
import java.util.stream.Collectors;
import java.util.Map;
import java.util.HashMap;

import org.springframework.beans.factory.annotation.Value;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.http.MediaType;

import com.tpvrestaurante.tpv.modules.producto.join.ProductoCategoriaDTO;
import jakarta.transaction.Transactional;

@Service
public class ProductoService {
    private final ProductoRepository repo;
    private final ProductoMapper mapper;
    
    @Value("${app.sync.web-central-url:http://localhost:8081}")
    private String webCentralBaseUrl;

    private WebClient webClient; 

    public ProductoService(ProductoRepository pr, ProductoMapper pm) {
        this.repo = pr;
        this.mapper = pm;
    }

    @PostConstruct
    public void initWebClient() {
        this.webClient = WebClient.create(webCentralBaseUrl);
    }

    public ProductoDto findById(Integer id) {
        return repo.findById(id).map(mapper::toDto).orElseThrow(() -> new RuntimeException("Producto no encontrado"));
    }
    
    public ProductoDto findByCodigo(String codigo) {
        return repo.findByCodigo(codigo).map(mapper::toDto).orElseThrow(() -> new RuntimeException("Producto no encontrado"));
    }

    public List<ProductoDto> findAll() {
        return repo.findAll().stream().map(mapper::toDto).collect(Collectors.toList());
    }

    @Transactional
    public List<ProductoDto> saveAll(List<ProductoDto> dtos) {
        List<ProductoEntity> entidades = dtos.stream()
            .map(dto -> {
                if (dto.getId() != null && dto.getId() < 0) dto.setId(null);
                return mapper.toEntity(dto);
            }).collect(Collectors.toList());

        List<ProductoDto> savedDtos = repo.saveAll(entidades).stream().map(mapper::toDto).collect(Collectors.toList());
        savedDtos.forEach(savedDto -> notificarAccionAWebCentral("/api/admin/crear", "POST", savedDto));
        return savedDtos;
    }

    public List<ProductoCategoriaDTO> getList() { return repo.findLista(); }

    public ProductoDto save(ProductoDto dto) {
        ProductoDto savedDto = mapper.toDto(repo.save(mapper.toEntity(dto)));
        notificarAccionAWebCentral("/api/admin/crear", "POST", savedDto);
        return savedDto;
    }

    public ProductoDto saveSilencioso(ProductoDto dto) { return mapper.toDto(repo.save(mapper.toEntity(dto))); }

    public void delete(Integer id) {
        repo.deleteById(id);
        notificarAccionAWebCentral("/api/admin/eliminar/" + id, "DELETE", null);
    }

    private void notificarAccionAWebCentral(String uri, String metodo, Object cuerpo) {
        Map<String, String> loginBody = new HashMap<>();
        loginBody.put("email", "acd@mail.com");
        loginBody.put("contrasena", "acd");

        this.webClient.post()
                .uri("/api/auth/login-custom")
                .contentType(MediaType.APPLICATION_JSON)
                .bodyValue(loginBody)
                .retrieve()
                .toBodilessEntity()
                .subscribe(loginResponse -> {
                    List<String> cookies = loginResponse.getHeaders().get("Set-Cookie");
                    if (cookies == null || cookies.isEmpty()) {
                        System.err.println("❌ Sincronización: No se pudo obtener la cookie de sesión.");
                        return;
                    }
                    String jSessionIdCookie = cookies.get(0).split(";")[0];

                    WebClient.RequestBodySpec requestSpec;
                    if ("DELETE".equalsIgnoreCase(metodo)) {
                        requestSpec = (WebClient.RequestBodySpec) this.webClient.delete().uri(uri);
                    } else {
                        requestSpec = this.webClient.post().uri(uri).contentType(MediaType.APPLICATION_JSON);
                        if (cuerpo != null) {
                            requestSpec.bodyValue(cuerpo);
                        }
                    }

                    requestSpec.header("Cookie", jSessionIdCookie)
                            .retrieve()
                            .bodyToMono(Void.class)
                            .subscribe(
                                success -> System.out.println("✅ Web Central exterior notificada con éxito de: " + metodo + " " + uri),
                                error -> System.err.println("❌ Error tras autenticar al notificar a la Web Central exterior: " + error.getMessage())
                            );
                }, error -> System.err.println("❌ Falló el inicio de sesión previo en la Web Central exterior: " + error.getMessage()));
    }
}
