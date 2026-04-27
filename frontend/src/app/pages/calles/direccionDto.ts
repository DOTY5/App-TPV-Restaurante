export interface DireccionDto {
  id?: number;
  calleId?: number;
  nombreLugar?: string;
  numero?: string;
  pisoPuerta?: string;
  codigoPostal?: string;
}

export interface CalleDto {
  id?: number;
  viaTipo?: string;
  nombre?: string;
}
