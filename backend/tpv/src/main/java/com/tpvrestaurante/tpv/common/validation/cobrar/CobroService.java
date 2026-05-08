package com.tpvrestaurante.tpv.common.validation.cobrar;

import org.springframework.stereotype.Service;

import com.tpvrestaurante.tpv.common.base.TipoServicio;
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
import com.tpvrestaurante.tpv.modules.venta.VentaService;

import jakarta.transaction.Transactional;

@Service
public class CobroService {
    private final PedidoRepository pedidoRepo;
    private final DetalleCacheRepository detalleCacheRepo;
    private final VentaService ventaService;
    private final TransaccionService transaccionService;
    private final PedidoMapper mapper;
    
    private final ComerCacheRepository comerRepo;
    private final DomicilioCacheRepository domRepo;
    private final RecogerCacheRepository recRepo;

    public CobroService(PedidoRepository pr, DetalleCacheRepository dcr, 
                        VentaService vs, TransaccionService ts, 
                        PedidoMapper mapper, ComerCacheRepository cr, 
                        DomicilioCacheRepository dmr, RecogerCacheRepository rr) {
        this.pedidoRepo = pr;
        this.detalleCacheRepo = dcr;
        this.ventaService = vs;
        this.transaccionService = ts;
        this.mapper = mapper;
        this.comerRepo = cr;
        this.domRepo = dmr;
        this.recRepo = rr;
    }

    @Transactional
    public void cobrar(PedidoDto pedidoDto, VentaDto ventaDto, TransaccionDto transaccionDto) {
        PedidoEntity pedido = mapper.toEntity(pedidoDto);
        pedido.setId(null); 
        PedidoEntity pedidoGuardado = pedidoRepo.save(pedido);

        transferirDatosEspecificos(pedidoDto.getReferenciaId(), pedidoDto.getTipoServicio());

        detalleCacheRepo.transferirCacheAPedidoReal(
        pedidoDto.getReferenciaId(), 
        pedidoDto.getTipoServicio().name(),
        pedidoGuardado.getId()
    );

        ventaDto.setPedidoId(pedidoGuardado.getId());
        VentaDto ventaGuardada = ventaService.save(ventaDto);
        transaccionDto.setVentaId(ventaGuardada.getId());
        transaccionService.save(transaccionDto);

        limpiarCabeceraCache(pedidoDto.getReferenciaId(), pedidoDto.getTipoServicio());

        detalleCacheRepo.deleteByReferenciaIdAndTipoServicio(
            pedidoDto.getReferenciaId(), 
            pedidoDto.getTipoServicio()
        );
    }

    private void transferirDatosEspecificos(String ref, TipoServicio tipo) {
        switch (tipo) {
            case MESA -> comerRepo.transferirAConsumoReal(Integer.parseInt(ref));
            case DOMICILIO -> domRepo.transferirADomicilioReal(ref);
            case RECOGER -> recRepo.transferirARecogerReal(Integer.parseInt(ref));
        }
    }


    private void limpiarCabeceraCache(String ref, TipoServicio tipo) {
        if (TipoServicio.MESA.equals(tipo)) comerRepo.deleteById(Integer.parseInt(ref));
        else if (TipoServicio.DOMICILIO.equals(tipo)) domRepo.deleteById(ref);
        else if (TipoServicio.RECOGER.equals(tipo)) recRepo.deleteById(Integer.parseInt(ref));
    }
}
