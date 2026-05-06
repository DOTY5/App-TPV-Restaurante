import { DetalleDto } from '../detalle/detalle-dto';

export interface PedidoDto {
  id?: number;
  usuarioId?: number;
  tipoServicio?: string;
  referenciaId?: string;
  fecha?: string | Date;
  detalles?: DetalleDto[];
}

export interface PedidoDetalleDto {
  pedidoId: number;
  fecha: string | Date;
  tipoServicio: string;
  referenciaId: string;
  lineaId: number;
  codigo: string;
  productoId: number;
  nombreProducto: string;
  cantidad: number;
  precioUnitario: number;
  descuento?: number;
  subtotal: number;
}
