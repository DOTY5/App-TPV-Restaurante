package com.tpvrestaurante.tpv.modules.comer.cache;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ComerCacheRepository extends JpaRepository<ComerCacheEntity, Integer> {
}
