package com.tpvrestaurante.tpv.modules.producto;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.tpvrestaurante.tpv.modules.producto.join.ProductoCategoriaDTO;

@Repository
public interface ProductoRepository extends JpaRepository<ProductoEntity, Integer> {
    @Query(value = "SELECT id, nombre, precio, nombre_categoria FROM vista_productos_categorias", nativeQuery = true)
    List<ProductoCategoriaDTO> findLista();

    Optional<ProductoEntity> findByCodigo(String codigo);

    @Query(value = "SELECT id, nombre, precio, nombre_categoria FROM vista_productos_categorias WHERE codigo = :codigo", nativeQuery = true)
    Optional<ProductoCategoriaDTO> findByCodigoEnVista(String codigo);

}
