import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly baseUrl = 'http://localhost:8080/api'; // URL de tu backend con H2

  constructor(private http: HttpClient) {}

  // Método genérico para GET   solo ver
  get<T>(endpoint: string) {
    return this.http.get<T>(`${this.baseUrl}/${endpoint}`).pipe(catchError(this.handleError));
  }

  // Método genérico para POST (ej: guardar ticket en H2)
  post<T>(endpoint: string, data: any) {
    return this.http
      .post<T>(`${this.baseUrl}/${endpoint}`, data)
      .pipe(catchError(this.handleError));
  }

  // Manejo de errores centralizado
  private handleError(error: HttpErrorResponse) {
    console.error('Error en la petición:', error);
    return throwError(() => new Error('Error de conexión con el TPV local.'));
  }
}
