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
