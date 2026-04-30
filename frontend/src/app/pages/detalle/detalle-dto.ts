export interface DetalleDto {
  id?: number;
  pedidoId?: number;
  productoId: number;
  nombreProducto?: string;
  cantidad: number;
  precioUnitario: number;
  descuento?: number;
  subtotal?: number;
}
