import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ErrorService } from './error-service';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private errorService = inject(ErrorService);
  private http = inject(HttpClient);

  /*private get baseUrl(): string {
    const port = (window as any).SERVER_PORT || '8082';
    return `http://localhost:${port}/api`;
  }*/

  private get baseUrl(): string {
    return '/api';
  }

  get<T>(endpoint: string, params?: any) {
    return this.http
      .get<T>(`${this.baseUrl}/${endpoint}`, { params })
      .pipe(catchError((e) => this.handle(e)));
  }

  post<T>(endpoint: string, data: any) {
    return this.http
      .post<T>(`${this.baseUrl}/${endpoint}`, data)
      .pipe(catchError((e) => this.handle(e)));
  }

  postJson<T>(endpoint: string, data: any) {
    return this.http
      .post<T>(`${this.baseUrl}/${endpoint}`, data, { responseType: 'text' as 'json' })
      .pipe(catchError((e) => this.handle(e)));
  }

  put<T>(endpoint: string, data: any) {
    return this.http
      .put<T>(`${this.baseUrl}/${endpoint}`, data)
      .pipe(catchError((e) => this.handle(e)));
  }

  delete<T>(endpoint: string) {
    return this.http
      .delete<T>(`${this.baseUrl}/${endpoint}`)
      .pipe(catchError((e) => this.handle(e)));
  }

  private handle(error: HttpErrorResponse) {
    const msg = this.errorService.manejarError(error);
    console.error('API Log:', error);
    return throwError(() => new Error(msg));
  }
}
