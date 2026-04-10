package com.tpvrestaurante.tpv.modules.domicilio.cache;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DomicilioCacheRepository extends JpaRepository<DomicilioCacheEntity, String> {
}
