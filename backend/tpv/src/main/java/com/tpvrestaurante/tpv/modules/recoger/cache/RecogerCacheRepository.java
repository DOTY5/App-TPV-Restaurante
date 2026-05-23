package com.tpvrestaurante.tpv.modules.recoger.cache;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface RecogerCacheRepository extends JpaRepository<RecogerCacheEntity, Integer> {
    @Modifying
    @Query(value = "INSERT INTO recoger (n_ticket, nombre, hora_recogida) " +
                   "SELECT n_ticket, nombre, hora_recogida FROM recoger_cache " +
                   "WHERE n_ticket = :nTicket", nativeQuery = true)
    void transferirARecogerReal(Integer nTicket);

    @Modifying
    @Query(value = "INSERT INTO recoger_cache (n_ticket, nombre) " +
                   "VALUES (:nTicket, :nombre)", nativeQuery = true)
    void meterRecogerCabecera(@Param("nTicket") Integer nTicket, 
                              @Param("nombre") String nombre);
}

