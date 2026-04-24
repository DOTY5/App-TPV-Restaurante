package com.tpvrestaurante.tpv.modules.usuario;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface UsuarioRepository extends JpaRepository<UsuarioEntity, Integer> {
    @Modifying
    @Query("UPDATE UsuarioEntity u SET u.activa = false")
    void desactivarTodos();
}
