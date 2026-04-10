package com.tpvrestaurante.tpv.modules.comer;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ComerRepository extends JpaRepository<ComerEntity, Long> {
}
