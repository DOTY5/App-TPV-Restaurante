package com.tpvrestaurante.tpv.common.validation.cobrar;

import org.springframework.stereotype.Service;
import jakarta.transaction.Transactional;

import com.tpvrestaurante.tpv.common.base.TipoServicio;
import com.tpvrestaurante.tpv.common.base.VentaEstado;
import com.tpvrestaurante.tpv.modules.comer.cache.ComerCacheRepository;
import com.tpvrestaurante.tpv.modules.detalle.cache.DetalleCacheRepository;
import com.tpvrestaurante.tpv.modules.domicilio.cache.DomicilioCacheRepository;
import com.tpvrestaurante.tpv.modules.pedido.PedidoDto;
import com.tpvrestaurante.tpv.modules.pedido.PedidoEntity;
import com.tpvrestaurante.tpv.modules.pedido.PedidoMapper;
import com.tpvrestaurante.tpv.modules.pedido.PedidoRepository;
import com.tpvrestaurante.tpv.modules.recoger.cache.RecogerCacheRepository;
import com.tpvrestaurante.tpv.modules.transaccion.TransaccionDto;
import com.tpvrestaurante.tpv.modules.transaccion.TransaccionService;
import com.tpvrestaurante.tpv.modules.venta.VentaDto;
import com.tpvrestaurante.tpv.modules.venta.VentaEntity;
import com.tpvrestaurante.tpv.modules.venta.VentaRepository;
import com.tpvrestaurante.tpv.modules.venta.VentaService;

@Service
public class CobroService {
    private final PedidoRepository pedidoRepo;
    private final DetalleCacheRepository detalleCacheRepo;
    private final VentaService ventaService;
    private final VentaRepository ventaRepo;
    private final TransaccionService transaccionService;
    private final PedidoMapper mapper;
    
    private final ComerCacheRepository comerRepo;
    private final DomicilioCacheRepository domRepo;
    private final RecogerCacheRepository recRepo;

    public CobroService(PedidoRepository pr, DetalleCacheRepository dcr, 
                        VentaService vs, VentaRepository vr, TransaccionService ts, 
                        PedidoMapper mapper, ComerCacheRepository cr, 
                        DomicilioCacheRepository dmr, RecogerCacheRepository rr) {
        this.pedidoRepo = pr;
        this.detalleCacheRepo = dcr;
        this.ventaService = vs;
        this.ventaRepo = vr;
        this.transaccionService = ts;
        this.mapper = mapper;
        this.comerRepo = cr;
        this.domRepo = dmr;
        this.recRepo = rr;
    }

    @Transactional
    public CobroResponse cobrar(PedidoDto pedidoDto, VentaDto ventaDto) {
        Long pedidoIdExistente = null;
        Long ventaIdExistente = null;
        String nTicketExistente = null;

        String ref = pedidoDto.getReferenciaId();
        switch (pedidoDto.getTipoServicio()) {
            case MESA -> {
                var cache = comerRepo.findById(Integer.parseInt(ref)).orElse(null);
                if (cache != null && cache.getPedidoId() != null) {
                    pedidoIdExistente = cache.getPedidoId();
                    ventaIdExistente = cache.getVentaId();
                }
            }
            case DOMICILIO -> {
                var cache = domRepo.findById(ref).orElse(null);
                if (cache != null && cache.getPedidoId() != null) {
                    pedidoIdExistente = cache.getPedidoId();
                    ventaIdExistente = cache.getVentaId();
                }
            }
            case RECOGER -> {
                var cache = recRepo.findById(Integer.parseInt(ref)).orElse(null);
                if (cache != null && cache.getPedidoId() != null) {
                    pedidoIdExistente = cache.getPedidoId();
                    ventaIdExistente = cache.getVentaId();
                }
            }
        }

        PedidoEntity pedidoGuardado;
        VentaDto ventaGuardada;

        if (pedidoIdExistente != null && ventaIdExistente != null) {
            pedidoGuardado = pedidoRepo.findById(pedidoIdExistente)
                .orElseThrow(() -> new RuntimeException("Pedido registrado en caché no encontrado en definitivas"));
            
            VentaEntity ventaActualizar = ventaRepo.findById(ventaIdExistente)
                .orElseThrow(() -> new RuntimeException("Venta registrada en caché no encontrada en definitivas"));
            ventaActualizar.setMontoTotalBruto(ventaDto.getMontoTotalBruto());
            VentaEntity ventaResult = ventaRepo.save(ventaActualizar);
            
            nTicketExistente = ventaResult.getnTicket();
            
            return new CobroResponse(pedidoIdExistente, ventaIdExistente, nTicketExistente);
        } 
        
        if (pedidoDto.getId() != null) {
            pedidoGuardado = pedidoRepo.findById(pedidoDto.getId())
                .orElseThrow(() -> new RuntimeException("Pedido base no encontrado"));
        } else {
            PedidoEntity pedido = mapper.toEntity(pedidoDto);
            pedido.setId(null); 
            pedidoGuardado = pedidoRepo.save(pedido);
        }

        detalleCacheRepo.transferirCacheAPedidoReal(
            pedidoDto.getReferenciaId(), 
            pedidoDto.getTipoServicio().name(),
            pedidoGuardado.getId()
        );

        ventaDto.setPedidoId(pedidoGuardado.getId());
        ventaDto.setEstado(VentaEstado.PENDIENTE); 
        
        ventaGuardada = ventaService.save(ventaDto);

        Long pId = pedidoGuardado.getId();
        Long vId = ventaGuardada.getId();
        
        switch (pedidoDto.getTipoServicio()) {
            case MESA -> comerRepo.findById(Integer.parseInt(ref)).ifPresent(c -> { c.setPedidoId(pId); c.setVentaId(vId); comerRepo.save(c); });
            case DOMICILIO -> domRepo.findById(ref).ifPresent(c -> { c.setPedidoId(pId); c.setVentaId(vId); domRepo.save(c); });
            case RECOGER -> recRepo.findById(Integer.parseInt(ref)).ifPresent(c -> { c.setPedidoId(pId); c.setVentaId(vId); recRepo.save(c); });
        }

        return new CobroResponse(pId, vId, ventaGuardada.getnTicket());
    }

    @Transactional
    public void registrarTransaccionPago(TransaccionDto transaccionDto, PedidoDto pedidoDto) {
        transaccionService.save(transaccionDto);

        VentaEntity venta = ventaRepo.findById(transaccionDto.getVentaId())
            .orElseThrow(() -> new RuntimeException("No se encontró la venta para liquidar"));
        venta.setEstado(VentaEstado.PAGADA);
        ventaRepo.save(venta);

        transferirDatosEspecificos(pedidoDto.getReferenciaId(), pedidoDto.getTipoServicio());

        limpiarCabeceraCache(pedidoDto.getReferenciaId(), pedidoDto.getTipoServicio());
        detalleCacheRepo.deleteByReferenciaIdAndTipoServicio(
            pedidoDto.getReferenciaId(), 
            pedidoDto.getTipoServicio()
        );
    }

    @Transactional
    public void anularVentaPendiente(Long ventaId) {
        VentaEntity venta = ventaRepo.findById(ventaId)
            .orElseThrow(() -> new RuntimeException("No se encontró la venta que se intenta anular"));
        
        venta.setEstado(VentaEstado.ANULADA);
        ventaRepo.save(venta);
    }

    private void transferirDatosEspecificos(String ref, TipoServicio tipo) {
        switch (tipo) {
            case MESA -> comerRepo.transferirAConsumoReal(Integer.parseInt(ref));
            case DOMICILIO -> domRepo.transferirADomicilioReal(ref);
            case RECOGER -> recRepo.transferirARecogerReal(Integer.parseInt(ref));
        }
    }

    private void limpiarCabeceraCache(String ref, TipoServicio tipo) {
        Long ventaIdParaAnular = null;

        if (TipoServicio.MESA.equals(tipo)) {
            var cache = comerRepo.findById(Integer.parseInt(ref)).orElse(null);
            if (cache != null) {
                ventaIdParaAnular = cache.getVentaId();
                comerRepo.deleteById(Integer.parseInt(ref));
            }
        } 
        else if (TipoServicio.DOMICILIO.equals(tipo)) {
            var cache = domRepo.findById(ref).orElse(null);
            if (cache != null) {
                ventaIdParaAnular = cache.getVentaId();
                domRepo.deleteById(ref);
            }
        } 
        else if (TipoServicio.RECOGER.equals(tipo)) {
            var cache = recRepo.findById(Integer.parseInt(ref)).orElse(null);
            if (cache != null) {
                ventaIdParaAnular = cache.getVentaId();
                recRepo.deleteById(Integer.parseInt(ref));
            }
        }

        if (ventaIdParaAnular != null) {
            ventaRepo.findById(ventaIdParaAnular).ifPresent(venta -> {
                if (venta.getEstado() == VentaEstado.PENDIENTE) {
                    venta.setEstado(VentaEstado.ANULADA);
                    ventaRepo.save(venta);
                    System.out.println("Auditoría de Caja: Venta " + venta.getId() + " cambiada a ANULADA automáticamente.");
                }
            });
        }
    }

}
