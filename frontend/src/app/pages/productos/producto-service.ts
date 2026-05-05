import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { CategoriaDto } from '../categoria/categoria-dto';
import { ProductoDto } from './producto-dto';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private api = inject(ApiService);

  getProductos() {
    return this.api.get<ProductoDto[]>('productos');
  }

  getByCodigo(codigo: string) {
    return this.api.get<ProductoDto>(`productos/codigo/${codigo}`);
  }

  getById(id: number) {
    return this.api.get<ProductoDto>(`productos/${id}`);
  }

  save(producto: ProductoDto) {
    return this.api.post<ProductoDto>('productos', producto);
  }

  saveAll(productos: ProductoDto[]) {
    return this.api.post<ProductoDto[]>('productos/saveall', productos);
  }

  delete(id: number) {
    return this.api.delete<void>(`productos/${id}`);
  }
}
