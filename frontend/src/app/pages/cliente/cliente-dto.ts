export interface ClienteDto {
  id: number;
  nombreFiscal: string;
  nif: string;
  direccionFiscal?: string;
  telefono?: string;
  email?: string;
  registro?: string;
}
