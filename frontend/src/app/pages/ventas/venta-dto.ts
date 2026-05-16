export enum VentaEstado {
  PENDIENTE = 'PENDIENTE',
  PAGADA = 'PAGADA',
  ANULADA = 'ANULADA',
}

export interface VentaDto {
  id?: number;
  clienteId?: number;
  nTicket?: string;
  estado?: VentaEstado;
  montoTotalBruto: number;
  montoSubtotal?: number;
  montoImpuesto?: number;
  fechaEmision?: string;

  pedidoId?: number;
  referenciaId?: string;
  tipoServicio: string;
  pagoEfectivo?: number;
  pagoTarjeta?: number;
  pagoOtro?: number;
  montoTotalPagado?: number;
}

export interface ResumenVentaDto {
  fecha: string;
  totalEfectivo: number;
  totalTarjeta: number;
  totalOtro: number;
  totalPagado: number;
  totalBruto: number;
  cantidadTickets: number;
}

export interface TransaccionDto {
  id?: number;
  ventaId?: number;
  pagoEfectivo?: number;
  pagoTarjeta?: number;
  pagoOtro?: number;
  montoTotalPagado?: number;
  referencia?: string;
  fechaPago?: string;
}
