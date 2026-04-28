import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EmpresaDto } from './perfil-dto';
import { ApiService } from '../../services/api-service';

@Injectable({
  providedIn: 'root',
})
export class PerfilService {
  private api = inject(ApiService);

  getAll(): Observable<EmpresaDto[]> {
    return this.api.get<EmpresaDto[]>('empresa');
  }

  getById(id: number): Observable<EmpresaDto> {
    return this.api.get<EmpresaDto>(`empresa/${id}`);
  }

  update(id: number, empresa: EmpresaDto): Observable<EmpresaDto> {
    return this.api.put<EmpresaDto>(`empresa/${id}`, empresa);
  }

  activar(id: number): Observable<EmpresaDto> {
    return this.api.put<EmpresaDto>(`empresa/${id}/activar`, {});
  }

  save(empresa: EmpresaDto): Observable<EmpresaDto> {
    return this.api.post<EmpresaDto>('empresa', empresa);
  }
}
