package com.tpvrestaurante.tpv.modules.empresa;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface EmpresaRepository extends JpaRepository<EmpresaEntity, Integer> {
    @Modifying
    @Query("UPDATE EmpresaEntity e SET e.activa = false")
    void desactivarTodas();
}
