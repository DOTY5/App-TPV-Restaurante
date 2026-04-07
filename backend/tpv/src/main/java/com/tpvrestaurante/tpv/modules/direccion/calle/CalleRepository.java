package com.tpvrestaurante.tpv.modules.direccion.calle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CalleRepository extends JpaRepository<CalleEntity, Integer> {}
