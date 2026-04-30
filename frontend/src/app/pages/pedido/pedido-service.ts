import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../services/api-service';
import { ComerDto, DomicilioDto, RecogerDto } from './tipo-pedido-dto';
import { PedidoDetalleDTO, PedidoDto } from '../pedido/pedido-dto';

@Injectable({
  providedIn: 'root',
})
export class PedidoService {
  private api = inject(ApiService);

  private getPath(modulo: string, cache: boolean): string {
    return `${modulo}${cache ? '-cache' : ''}`;
  }

  // --- MÉTODOS LISTADO (Para la Caja) ---
  getAllComer(cache = true): Observable<ComerDto[]> {
    return this.api.get<ComerDto[]>(this.getPath('comer', cache));
  }

  getAllDomicilio(cache = true): Observable<DomicilioDto[]> {
    return this.api.get<DomicilioDto[]>(this.getPath('domicilio', cache));
  }

  getAllRecoger(cache = true): Observable<RecogerDto[]> {
    return this.api.get<RecogerDto[]>(this.getPath('recoger', cache));
  }

  // --- MÉTODOS INDIVIDUALES ---
  getComer(id: number, cache = true): Observable<ComerDto> {
    return this.api.get<ComerDto>(`${this.getPath('comer', cache)}/${id}`);
  }

  upsertComer(dto: ComerDto, cache = true): Observable<ComerDto> {
    return this.api.post<ComerDto>(this.getPath('comer', cache), dto);
  }

  getDomicilio(id: string, cache = true): Observable<DomicilioDto> {
    return this.api.get<DomicilioDto>(`${this.getPath('domicilio', cache)}/${id}`);
  }

  upsertDomicilio(dto: DomicilioDto, cache = true): Observable<DomicilioDto> {
    return this.api.post<DomicilioDto>(this.getPath('domicilio', cache), dto);
  }

  getRecoger(id: number, cache = true): Observable<RecogerDto> {
    return this.api.get<RecogerDto>(`${this.getPath('recoger', cache)}/${id}`);
  }

  upsertRecoger(dto: RecogerDto, cache = true): Observable<RecogerDto> {
    return this.api.post<RecogerDto>(this.getPath('recoger', cache), dto);
  }

  // --- HISTORIAL Y VISTA ---
  getHistorial(): Observable<PedidoDto[]> {
    return this.api.get<PedidoDto[]>('pedidos');
  }

  getVistaDetalles(id: string | number, cache = true): Observable<PedidoDetalleDTO[]> {
    const endpoint = cache ? 'detalles-cache/vista' : 'pedidos/vista';
    return this.api.get<PedidoDetalleDTO[]>(`${endpoint}/${id}`);
  }
}
