export interface DireccionDto {
  id?: number;
  calleId?: number;
  nombreLugar?: string;
  numero?: string;
  pisoPuerta?: string;
  codigoPostal?: string;
  detalles?: string;
}

export interface CalleDto {
  id?: number;
  viaTipo?: string;
  nombre?: string;
}

export interface DireccionCompletaDTO {
  telefono?: string;
  direccionId: number;
  viaTipo: string;
  nombreCalle: string;
  numero: string;
  pisoPuerta?: string;
  codigoPostal: string;
  nombreLugar?: string;
  detalles?: string;
}
