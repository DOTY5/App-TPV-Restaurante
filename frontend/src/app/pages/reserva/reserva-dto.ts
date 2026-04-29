export enum EstadoReserva {
  PENDIENTE = 'PENDIENTE',
  CONFIRMADA = 'CONFIRMADA',
  CANCELADA = 'CANCELADA',
  FINALIZADA = 'FINALIZADA',
}

export interface ReservaDTO {
  id?: number;
  nombre: string;
  telefono: string;
  fecha: string | Date;
  nPersonas: number;
  detalles?: string;
  estado: EstadoReserva;
}
