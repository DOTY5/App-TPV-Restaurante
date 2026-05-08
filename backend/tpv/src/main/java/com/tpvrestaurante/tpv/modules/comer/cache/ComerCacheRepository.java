package com.tpvrestaurante.tpv.modules.comer.cache;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface ComerCacheRepository extends JpaRepository<ComerCacheEntity, Integer> {
    @Modifying
    @Query(value = "INSERT INTO comer (mesa, n_personas, hora_terminado) " +
                   "SELECT mesa, n_personas, CURRENT_TIMESTAMP FROM comer_cache " +
                   "WHERE mesa = :mesaId", nativeQuery = true)
    void transferirAConsumoReal(Integer mesaId);
}
