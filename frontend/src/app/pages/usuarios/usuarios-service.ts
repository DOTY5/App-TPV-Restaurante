import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../services/api-service';
import { UsuarioDto } from './usuariosDto';

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {
  private api = inject(ApiService);

  getAll(): Observable<UsuarioDto[]> {
    return this.api.get<UsuarioDto[]>('usuarios');
  }

  getById(id: number): Observable<UsuarioDto> {
    return this.api.get<UsuarioDto>(`usuarios/${id}`);
  }

  activar(id: number): Observable<UsuarioDto> {
    return this.api.put<UsuarioDto>(`usuarios/${id}/activar`, {});
  }

  save(usuario: Omit<UsuarioDto, 'id'>): Observable<UsuarioDto> {
    return this.api.post<UsuarioDto>('usuarios', usuario);
  }

  update(id: number, usuario: Partial<UsuarioDto>): Observable<UsuarioDto> {
    return this.api.put<UsuarioDto>(`usuarios/${id}`, usuario);
  }
}
