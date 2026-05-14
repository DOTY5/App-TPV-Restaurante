import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private api = inject(ApiService);

  accesoConcedido = false;

  validarClaveActivo(contrasena: string): Observable<{ valido: boolean }> {
    return this.api.post<{ valido: boolean }>('usuarios/validar-contrasena', { contrasena });
  }
}
