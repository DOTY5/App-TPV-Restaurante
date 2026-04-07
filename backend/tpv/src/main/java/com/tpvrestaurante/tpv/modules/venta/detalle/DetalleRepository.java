package com.tpvrestaurante.tpv.modules.venta.detalle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DetalleRepository extends JpaRepository<DetalleEntity, Integer> {}
