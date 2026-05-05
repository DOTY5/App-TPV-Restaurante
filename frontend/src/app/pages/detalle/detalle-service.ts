import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../services/api-service';
import { PedidoDetalleDto } from '../pedido/pedido-dto';
import { DetalleDto } from './detalle-dto';

@Injectable({
  providedIn: 'root',
})
export class DetalleService {
  private api = inject(ApiService);

  private getPath(cache: boolean): string {
    return cache ? 'detalles-cache' : 'pedido-detalles';
  }

  getDetalles(id: string | number, cache = true): Observable<PedidoDetalleDto[]> {
    const subPath = cache ? `referencia/${id}` : `pedido/${id}`;
    return this.api.get<PedidoDetalleDto[]>(`${this.getPath(cache)}/${subPath}`);
  }

  saveDetalle(dto: DetalleDto, cache = true): Observable<DetalleDto> {
    return this.api.post<DetalleDto>(this.getPath(cache), dto);
  }

  deleteDetalle(
    id: string | number,
    prodId: number,
    precio: number,
    cache = true,
  ): Observable<void> {
    const base = this.getPath(cache);
    const url = cache ? `${base}/${id}/${prodId}/${precio}` : `${base}/${prodId}`;

    return this.api.delete<void>(url);
  }

  clearCache(refId: string): Observable<void> {
    return this.api.delete<void>(`${this.getPath(true)}/referencia/${refId}`);
  }
}
