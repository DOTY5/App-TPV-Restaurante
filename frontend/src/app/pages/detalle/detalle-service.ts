import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../services/api-service';
import { PedidoDetalleDTO } from '../pedido/pedido-dto';

@Injectable({
  providedIn: 'root',
})
export class DetalleService {
  private api = inject(ApiService);

  private getPath(cache: boolean): string {
    return cache ? 'detalles-cache' : 'pedido-detalles';
  }

  getDetalles(id: string | number, cache = true): Observable<PedidoDetalleDTO[]> {
    const subPath = cache ? `referencia/${id}` : `pedido/${id}`;
    return this.api.get<PedidoDetalleDTO[]>(`${this.getPath(cache)}/${subPath}`);
  }

  saveDetalle(dto: PedidoDetalleDTO, cache = true): Observable<PedidoDetalleDTO> {
    return this.api.post<PedidoDetalleDTO>(this.getPath(cache), dto);
  }

  deleteDetalle(referencia: string | number, productoId?: number, cache = true): Observable<void> {
    const url = cache
      ? `${this.getPath(true)}/${referencia}/${productoId}`
      : `${this.getPath(false)}/${referencia}`;

    return this.api.delete<void>(url);
  }

  clearCache(referenciaId: string): Observable<void> {
    return this.api.delete<void>(`${this.getPath(true)}/referencia/${referenciaId}`);
  }
}
