package com.tpvrestaurante.tpv.modules.producto;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.tpvrestaurante.tpv.modules.producto.join.ProductoCategoriaDTO;

@Repository
public interface ProductoRepository extends JpaRepository<ProductoEntity, Integer> {
    @Query(value = """
        SELECT p.id, p.nombre, p.precio, c.nombre as nombreCategoria
        FROM producto p
        LEFT JOIN categoria c ON p.categoria_id = c.id
        """, nativeQuery = true)
    List<ProductoCategoriaDTO> findLista();
}
