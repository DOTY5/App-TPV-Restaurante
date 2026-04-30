export interface ComerDto {
  id?: number;
  mesa: number;
  nPersonas: number;
  horaTerminado?: string | Date;
}

export interface DomicilioDto {
  id?: number;
  telefono: string;
  direccionId: number | null;
  horaDeseada?: string | Date;
  detalles?: string;
}

export interface RecogerDto {
  id?: number;
  nTicket: number;
  nombre?: string;
  horaRecogida?: string | Date;
}
