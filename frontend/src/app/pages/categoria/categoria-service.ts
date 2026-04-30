import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { Observable } from 'rxjs';
import { CategoriaDto } from './categoria-dto';

@Injectable({
  providedIn: 'root',
})
export class CategoriaService {
  private api = inject(ApiService);

  findAll(): Observable<CategoriaDto[]> {
    return this.api.get<CategoriaDto[]>('categorias');
  }

  getCategorias() {
    return this.api.get<CategoriaDto[]>('categorias');
  }

  save(categoria: CategoriaDto): Observable<CategoriaDto> {
    return this.api.post<CategoriaDto>('categorias', categoria);
  }

  delete(id: number): Observable<CategoriaDto> {
    return this.api.delete<CategoriaDto>(`categorias/${id}`);
  }
}
