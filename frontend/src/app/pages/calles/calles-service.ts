import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { DireccionCompletaDTO, DireccionDto, CalleDto } from './direccionDto';

@Injectable({
  providedIn: 'root',
})
export class CallesService {
  private api = inject(ApiService);

  getCompleto() {
    return this.api.get<DireccionCompletaDTO[]>('direcciones/completo');
  }

  getDirecciones() {
    return this.api.get<DireccionDto[]>('direcciones');
  }

  getDireccionById(id: number) {
    return this.api.get<DireccionDto>(`direcciones/${id}`);
  }

  saveDireccion(direccion: DireccionDto) {
    return this.api.post<DireccionDto>('direcciones', direccion);
  }

  deleteDireccion(id: number) {
    return this.api.delete<void>(`direcciones/${id}`);
  }

  getCalles() {
    return this.api.get<CalleDto[]>('calles');
  }

  getCalleById(id: number) {
    return this.api.get<CalleDto>(`calles/${id}`);
  }

  saveCalle(calle: CalleDto) {
    return this.api.post<CalleDto>('calles', calle);
  }

  deleteCalle(id: number) {
    return this.api.delete<void>(`calles/${id}`);
  }
}
