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
        400: 'Solicitud incorrecta: verifique los datos enviados.',
        401: 'Sesión expirada: por favor, vuelva a identificarse.',
        403: 'Acceso denegado: no tiene permisos para esta acción.',
        404: 'Recurso no encontrado: el dato podría haber sido eliminado.',
        405: 'Método no permitido: error en la configuración del servidor.',
        408: 'Tiempo de espera agotado: el servidor tarda demasiado en responder.',
        409: 'Conflicto: el registro ya existe o hay un problema de integridad.',
        422: 'Error de validación: los datos no cumplen con los requisitos.',
        429: 'Demasiadas peticiones: por favor, espere un momento.',
        500: 'Error interno: el servidor falló al procesar la solicitud.',
        502: 'Puerta de enlace no disponible: error de red externa.',
        503: 'Servicio no disponible: servidor en mantenimiento o saturado.',
        504: 'Tiempo de espera de puerta de enlace agotado.',
      };
      mensaje = mensajes[error.status] || `Error desconocido (Código: ${error.status})`;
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
