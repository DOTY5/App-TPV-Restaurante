package com.tpvrestaurante.tpv.modules.producto;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.tpvrestaurante.tpv.modules.producto.join.ProductoCategoriaDTO;

@Repository
public interface ProductoRepository extends JpaRepository<ProductoEntity, Integer> {
    @Query(value = "SELECT id, nombre, precio, nombre_categoria FROM vista_productos_categorias", nativeQuery = true)
    List<ProductoCategoriaDTO> findLista();

}
