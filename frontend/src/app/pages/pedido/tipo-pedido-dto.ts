export interface ComerDto {
  id?: number;
  mesa: number;
  nPersonas: number;
  horaTerminado?: string | Date;
  pedidoId?: number;
  ventaId?: number;
}

export interface DomicilioDto {
  id?: number;
  telefono: string;
  direccionId: number | null;
  horaDeseada?: string | Date;
  detalles?: string;
  pedidoId?: number;
  ventaId?: number;
}

export interface RecogerDto {
  id?: number;
  nTicket: number;
  nombre?: string;
  horaRecogida?: string | Date;
  pedidoId?: number;
  ventaId?: number;
}
