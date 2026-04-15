import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { VentaDto } from './ventaDto';

@Injectable({
  providedIn: 'root',
})
export class VentaService {
  private api = inject(ApiService);

  findAll() {
    return this.api.get<VentaDto[]>('ventas');
  }

  findHistorial() {
    return this.api.get<VentaDto[]>('ventas/historial');
  }

  create(venta: VentaDto) {
    return this.api.post<VentaDto>('ventas', venta);
  }
}
