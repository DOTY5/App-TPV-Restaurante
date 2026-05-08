package com.tpvrestaurante.tpv.modules.domicilio.cache;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface DomicilioCacheRepository extends JpaRepository<DomicilioCacheEntity, String> {
    @Modifying
    @Query(value = "INSERT INTO domicilio (telefono, direccion_id, hora_deseada, detalles) " +
                   "SELECT telefono, direccion_id, hora_deseada, detalles FROM domicilio_cache " +
                   "WHERE telefono = :telefono", nativeQuery = true)
    void transferirADomicilioReal(String telefono);
}
