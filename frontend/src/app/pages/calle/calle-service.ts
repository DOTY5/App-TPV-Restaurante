import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { CalleDto } from '../direccion/direccion-dto';

@Injectable({
  providedIn: 'root',
})
export class CalleService {
  private api = inject(ApiService);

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
