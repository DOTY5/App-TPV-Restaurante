import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { ApiService } from '../../services/api-service';
import { ComerDto, DomicilioDto, RecogerDto } from './tipo-pedido-dto';
import { PedidoDetalleDto, PedidoDto } from '../pedido/pedido-dto';

@Injectable({
  providedIn: 'root',
})
export class PedidoService {
  private api = inject(ApiService);

  private pedidoBorradoSource = new BehaviorSubject<boolean>(false);
  pedidoBorrado$ = this.pedidoBorradoSource.asObservable();

  notificarBorrado() {
    this.pedidoBorradoSource.next(true);
  }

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

  getVistaDetalles(id: string | number, cache = true): Observable<PedidoDetalleDto[]> {
    const endpoint = cache ? 'detalles-cache/vista' : 'detalles/pedido';
    return this.api.get<PedidoDetalleDto[]>(`${endpoint}/${id}`);
  }

  deletePedidoCache(id: string | number, tipo: string): Observable<void> {
    const tipoNormalizado = tipo.toLowerCase();
    const tipoFinal = tipoNormalizado === 'mesa' ? 'comer' : tipoNormalizado;
    return this.api.delete<void>(`${this.getPath(tipoFinal as any, true)}/${id}`);
  }

  getDireccionFrecuente(telefono: string): Observable<number | null> {
    return this.api.get<number | null>(`domicilio/frecuente/${telefono}`);
  }

  // --- PROCESO DE VENTA ---
  finalizarVenta(payload: any): Observable<void> {
    return this.api.post<void>('pedidos/finalizar', payload);
  }
}
