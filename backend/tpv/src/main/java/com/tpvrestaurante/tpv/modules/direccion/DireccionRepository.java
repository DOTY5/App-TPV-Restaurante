package com.tpvrestaurante.tpv.modules.direccion;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.tpvrestaurante.tpv.modules.direccion.join.DireccionCompletaDTO;

@Repository
public interface DireccionRepository extends JpaRepository<DireccionEntity, Integer> {
    @Query(value = "SELECT * FROM vista_direccion_completa", nativeQuery = true)
    List<DireccionCompletaDTO> getDireccionCompleta();

    @Query(value = "SELECT * FROM vista_domicilio_completo WHERE telefono = :telefono", nativeQuery = true)
    List<DireccionCompletaDTO> findAllDireccionesByTelefono(String telefono);

}
