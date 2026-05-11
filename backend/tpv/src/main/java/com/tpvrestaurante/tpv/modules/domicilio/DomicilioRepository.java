package com.tpvrestaurante.tpv.modules.domicilio;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface DomicilioRepository extends JpaRepository<DomicilioEntity, Long> {

    @Query(value = "SELECT direccion_id FROM domicilio " +
                   "WHERE telefono = :telefono " +
                   "GROUP BY direccion_id " +
                   "ORDER BY COUNT(direccion_id) DESC " +
                   "LIMIT 1", nativeQuery = true)
    Optional<Integer> findMostUsedDireccionId(@Param("telefono") String telefono);
}
