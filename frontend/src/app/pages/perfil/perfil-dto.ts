export interface EmpresaDto {
  id?: number;
  nombre: string;
  nif: string;
  direccion?: string;
  telefono?: string;
  email?: string;
  web?: string;
  logoUrl?: string;
  ivaPorcentaje: number;
  activa: boolean;
}
