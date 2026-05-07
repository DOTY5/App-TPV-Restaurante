export interface DetalleDto {
  id?: number;
  pedidoId?: number;
  referenciaId: string;
  tipoServicio: 'MESA' | 'RECOGER' | 'DOMICILIO';
  codigo: string;
  productoId: number;
  nombreProducto?: string;
  cantidad: number;
  precioUnitario: number;
  descuento?: number;
  subtotal?: number;
}
