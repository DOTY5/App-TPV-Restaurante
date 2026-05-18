import { inject, Injectable } from '@angular/core';
import { ApiService } from './api-service';
import { PedidoDto } from '../pages/pedido/pedido-dto';
import { TransaccionDto, VentaDto } from '../pages/ventas/venta-dto';
import { Observable } from 'rxjs';

interface CobroResponse {
  pedidoId: number;
  ventaId: number;
  nTicket: string;
}

@Injectable({
  providedIn: 'root',
})
export class CobroService {
  private api = inject(ApiService);

  procesarCobro(datos: { pedido: PedidoDto; venta: VentaDto }): Observable<CobroResponse> {
    return this.api.post<CobroResponse>('cobros', datos);
  }

  anularVenta(ventaId: number): Observable<void> {
    return this.api.post<void>(`cobros/anular/${ventaId}`, {});
  }

  registrarPagoFinal(datos: {
    pedido: PedidoDto;
    venta: VentaDto;
    transaccion: TransaccionDto;
  }): Observable<void> {
    return this.api.post<void>('cobros/registrar-pago', datos);
  }
}
