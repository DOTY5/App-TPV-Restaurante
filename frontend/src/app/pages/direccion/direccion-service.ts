import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { DireccionCompletaDTO, DireccionDto } from './direccion-dto';

@Injectable({
  providedIn: 'root',
})
export class DireccionService {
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

  getDireccionByTelefono(telefono: string) {
    return this.api.get<DireccionCompletaDTO>(`direcciones/telefono/${telefono}`);
  }

  saveDireccion(direccion: DireccionDto) {
    return this.api.post<DireccionDto>('direcciones', direccion);
  }

  deleteDireccion(id: number) {
    return this.api.delete<void>(`direcciones/${id}`);
  }
}
