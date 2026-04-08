import { Injectable } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { VentaDto } from './ventaDto';

@Injectable({
  providedIn: 'root',
})
export class VentaService {
  constructor(private api: ApiService) {}

  findAll() {
    return this.api.get<VentaDto[]>('ventas');
  }

  create(venta: VentaDto) {
    return this.api.post<VentaDto>('ventas', venta);
  }
}
