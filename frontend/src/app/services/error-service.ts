import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { Ventana } from '../components/ventana/ventana';

@Injectable({
  providedIn: 'root',
})
export class ErrorService {
  private dialog = inject(Dialog);

  public manejarError(error: HttpErrorResponse): string {
    let mensaje = 'Ha ocurrido un error inesperado.';

    if (error.status === 0) mensaje = 'Sin conexión con el servidor local o error de red.';
    else if (error.error && typeof error.error.message === 'string') mensaje = error.error.message;
    else {
      const mensajes: Record<number, string> = {
        400: 'Solicitud incorrecta.',
        401: 'Sesión expirada.',
        403: 'Acceso denegado.',
        404: 'No encontrado.',
        405: 'Método no permitido.',
        408: 'Tiempo agotado.',
        409: 'Conflicto de datos.',
        422: 'Error de validación.',
        429: 'Demasiadas peticiones.',
        500: 'Error interno.',
        502: 'Error de red externa.',
        503: 'Servicio no disponible.',
        504: 'Tiempo de espera agotado.',
      };
      mensaje =
        `${error.status} ${mensajes[error.status]}` ||
        `Error desconocido (Código: ${error.status})`;
    }

    this.mostrarVentanaError(mensaje);
    return mensaje;
  }

  private mostrarVentanaError(mensaje: string) {
    this.dialog.closeAll();

    this.dialog.open(Ventana, {
      width: '400px',
      hasBackdrop: false,
      panelClass: 'posicion-error-toast',
      data: {
        title: 'Aviso del Sistema',
        message: mensaje,
        btnClass: 'btn-danger',
      },
    });
  }
}
