import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { ReservaDTO } from './reserva-dto';

@Injectable({
  providedIn: 'root',
})
export class ReservaService {
  private api = inject(ApiService);

  getAll() {
    return this.api.get<ReservaDTO[]>('reservas');
  }

  getById(id: number) {
    return this.api.get<ReservaDTO>(`reservas/${id}`);
  }

  create(reserva: ReservaDTO) {
    return this.api.post<ReservaDTO>('reservas', reserva);
  }

  update(id: number, reserva: ReservaDTO) {
    return this.api.put<ReservaDTO>(`reservas/${id}`, reserva);
  }

  delete(id: number) {
    return this.api.delete<void>(`reservas/${id}`);
  }
}
