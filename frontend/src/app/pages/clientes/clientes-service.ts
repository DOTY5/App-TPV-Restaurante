import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { ClienteDto } from './clienteDto';

@Injectable({
  providedIn: 'root',
})
export class ClientesService {
  private api = inject(ApiService);

  getClientes() {
    return this.api.get<ClienteDto[]>('clientes');
  }

  save(cliente: ClienteDto) {
    return this.api.post<ClienteDto>('clientes', cliente);
  }

  saveAll(clientes: ClienteDto[]) {
    return this.api.post<ClienteDto[]>('clientes/saveall', clientes);
  }

  delete(id: number) {
    return this.api.delete<void>(`clientes/${id}`);
  }
}
