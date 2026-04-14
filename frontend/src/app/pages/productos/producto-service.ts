import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { CategoriaDto } from '../categorias/categoriaDto';
import { ProductoDto } from './productoDto';
import { forkJoin, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private api = inject(ApiService);

  getCategorias() {
    return this.api.get<CategoriaDto[]>('categorias');
  }

  getProductos() {
    return this.api.get<ProductoDto[]>('productos');
  }

  findLista(): Observable<any[]> {
    return this.api.get<any[]>('productos/lista');
  }
}
