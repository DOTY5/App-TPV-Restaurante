package com.tpvrestaurante.tpv.modules.recoger.cache;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RecogerCacheRepository extends JpaRepository<RecogerCacheEntity, Integer> {
}
